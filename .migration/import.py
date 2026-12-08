#!/usr/bin/env python3
"""Import the verified portfolio archive into its newly created Git repository.

This program reads only repository-local staging parts. It performs no network
requests and never handles an authentication credential. The source archive is
pinned below so changing the manifest cannot authorize different contents.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import os
from pathlib import Path, PurePosixPath, PureWindowsPath
import re
import shutil
import stat
import subprocess
import sys
import tempfile
import zipfile


ARCHIVE_SHA256 = "8e56c4df0df42fb884baee919eef313b3f2eb676ac5bf040e7ab85bffe754ecc"
ARCHIVE_SIZE = 108_069_334
UNCOMPRESSED_SIZE = 139_797_597
EXPECTED_FILES = 488
PART_SIZE = 8 * 1024 * 1024
BUFFER_SIZE = 1024 * 1024
RESERVED_NAMES = {".git", ".github", ".migration"}
SHA256_RE = re.compile(r"[0-9a-f]{64}\Z")


class MigrationError(Exception):
    """The staged import did not meet its verified contract."""


def require(condition: bool, message: str) -> None:
    if not condition:
        raise MigrationError(message)


def sha256_file(path: Path) -> str:
    digest = hashlib.sha256()
    with path.open("rb") as stream:
        for chunk in iter(lambda: stream.read(BUFFER_SIZE), b""):
            digest.update(chunk)
    return digest.hexdigest()


def require_integer(value: object, expected: int, label: str) -> None:
    require(type(value) is int and value == expected, f"Unexpected {label}.")


def load_manifest(staging: Path) -> dict:
    path = staging / "manifest.json"
    require(path.is_file() and not path.is_symlink(), "Missing regular manifest.json.")
    require(path.stat().st_size <= 64 * 1024, "Manifest exceeds its size limit.")
    manifest = json.loads(path.read_text(encoding="utf-8"))
    require(isinstance(manifest, dict), "Manifest must be an object.")
    require(
        set(manifest) == {"archive_sha256", "archive_size", "parts", "expected_files"},
        "Unexpected manifest fields.",
    )
    require(manifest["archive_sha256"] == ARCHIVE_SHA256, "Archive SHA does not match the prepared copy.")
    require_integer(manifest["archive_size"], ARCHIVE_SIZE, "archive size")
    require_integer(manifest["expected_files"], EXPECTED_FILES, "file count")
    parts = manifest["parts"]
    expected_count = (ARCHIVE_SIZE + PART_SIZE - 1) // PART_SIZE
    require(isinstance(parts, list) and len(parts) == expected_count, "Unexpected number of archive parts.")
    for index, part in enumerate(parts):
        require(isinstance(part, dict), "Each archive part must be an object.")
        require({"path", "size", "sha256"}.issubset(part)
                and set(part).issubset({"path", "size", "sha256", "git_sha"}),
                "Unexpected archive part fields.")
        expected_path = f".migration/part-{index:03d}.bin"
        require(part["path"] == expected_path, f"Unexpected path for archive part {index}.")
        expected_size = min(PART_SIZE, ARCHIVE_SIZE - index * PART_SIZE)
        require_integer(part["size"], expected_size, f"size for archive part {index}")
        require(isinstance(part["sha256"], str) and SHA256_RE.fullmatch(part["sha256"]) is not None,
                f"Invalid SHA-256 for archive part {index}.")
    return manifest


def assemble_archive(root: Path, manifest: dict, archive_path: Path) -> None:
    archive_hash = hashlib.sha256()
    total_size = 0
    with archive_path.open("xb") as output:
        for part in manifest["parts"]:
            source = root / part["path"]
            require(source.is_file() and not source.is_symlink(), f"Missing regular part: {part['path']}.")
            require(source.stat().st_size == part["size"], f"Part size mismatch: {part['path']}.")
            part_hash = hashlib.sha256()
            part_size = 0
            with source.open("rb") as stream:
                for chunk in iter(lambda: stream.read(BUFFER_SIZE), b""):
                    part_size += len(chunk)
                    part_hash.update(chunk)
                    archive_hash.update(chunk)
                    output.write(chunk)
            require(part_size == part["size"], f"Part changed while being read: {part['path']}.")
            require(part_hash.hexdigest() == part["sha256"], f"Part checksum mismatch: {part['path']}.")
            total_size += part_size
    require(total_size == ARCHIVE_SIZE, "Reassembled archive size mismatch.")
    require(archive_hash.hexdigest() == ARCHIVE_SHA256, "Reassembled archive checksum mismatch.")


def validate_member(info: zipfile.ZipInfo) -> str:
    name = info.filename
    require(bool(name) and not info.is_dir(), "The archive must contain files only.")
    require("\\" not in name and not any(ord(char) < 32 for char in name), "Invalid archive pathname.")
    require(not name.startswith("/") and not PureWindowsPath(name).drive, "Absolute archive pathname.")
    components = name.split("/")
    require(all(component not in {"", ".", ".."} for component in components), "Archive path traversal.")
    require(not any(component.casefold() in RESERVED_NAMES for component in components),
            "Reserved repository path in archive.")
    require(PurePosixPath(name).as_posix() == name, "Non-canonical archive pathname.")
    mode = info.external_attr >> 16
    require(stat.S_IFMT(mode) in {0, stat.S_IFREG}, "Archive contains a symlink or special file.")
    require(not info.flag_bits & 0x1, "Encrypted archive members are not supported.")
    require(0 <= info.file_size <= UNCOMPRESSED_SIZE, "Invalid archive member size.")
    return name


def extract_verified_archive(archive_path: Path, extraction_root: Path) -> dict[str, str]:
    files: dict[str, str] = {}
    with zipfile.ZipFile(archive_path) as archive:
        entries = archive.infolist()
        require(len(entries) == EXPECTED_FILES, "Archive entry count differs from the prepared copy.")
        names = [validate_member(info) for info in entries]
        require(len(set(names)) == EXPECTED_FILES, "Duplicate archive paths.")
        require(len({name.casefold() for name in names}) == EXPECTED_FILES, "Case-colliding archive paths.")
        require(sum(info.file_size for info in entries) == UNCOMPRESSED_SIZE, "Unexpected expanded archive size.")
        require("index.html" in names and ".nojekyll" in names and "README.md" in names,
                "Missing portfolio entry or Pages configuration.")
        name_set = set(names)
        for name in names:
            require(not any(parent.as_posix() in name_set for parent in PurePosixPath(name).parents if str(parent) != "."),
                    "An archive file conflicts with a directory path.")
        for info, name in zip(entries, names):
            target = extraction_root / name
            target.parent.mkdir(parents=True, exist_ok=True)
            digest = hashlib.sha256()
            size = 0
            with archive.open(info, "r") as source, target.open("xb") as output:
                for chunk in iter(lambda: source.read(BUFFER_SIZE), b""):
                    size += len(chunk)
                    require(size <= info.file_size, f"Expanded size overflow: {name}.")
                    digest.update(chunk)
                    output.write(chunk)
            require(size == info.file_size, f"Expanded size mismatch: {name}.")
            target.chmod(0o644)
            files[name] = digest.hexdigest()
    require(len(files) == EXPECTED_FILES, "Unexpected extracted file count.")
    return files


def site_files(root: Path, expected_paths: set[str]) -> set[str]:
    """Inspect only the site payload, leaving repository metadata untouched."""
    found: set[str] = set()
    allowed_directories = {parent.as_posix() for name in expected_paths
                           for parent in PurePosixPath(name).parents if str(parent) != "."}
    for current, directories, filenames in os.walk(root, topdown=True, followlinks=False):
        parent = Path(current)
        if parent == root:
            directories[:] = [name for name in directories if name not in RESERVED_NAMES]
            filenames = [name for name in filenames if name not in RESERVED_NAMES]
        for name in directories:
            path = parent / name
            relative = path.relative_to(root).as_posix()
            require(not path.is_symlink(), f"Destination directory is a symlink: {relative}.")
            require(relative in allowed_directories, f"Unexpected existing directory: {relative}.")
        for name in filenames:
            path = parent / name
            relative = path.relative_to(root).as_posix()
            require(path.is_file() and not path.is_symlink(), f"Destination is not a regular file: {relative}.")
            require(relative in expected_paths, f"Unexpected existing file: {relative}.")
            found.add(relative)
    return found


def run(root: Path) -> None:
    root = root.resolve(strict=True)
    result = subprocess.run(["git", "-C", str(root), "rev-parse", "--show-toplevel"],
                            check=True, text=True, capture_output=True)
    require(Path(result.stdout.strip()).resolve() == root, "Run the importer from the repository root.")
    staging = root / ".migration"
    require(not staging.is_symlink(), "Staging must not be a symlink.")
    if not staging.exists():
        print("No staging directory remains; the import has already completed.")
        return
    require(staging.is_dir(), "Staging must be a directory.")
    require(not (root / ".github").is_symlink(), "Workflow directory must not be a symlink.")
    manifest = load_manifest(staging)
    with tempfile.TemporaryDirectory(prefix="portfolio-import-") as temporary:
        temporary_root = Path(temporary)
        archive_path = temporary_root / "portfolio.zip"
        extraction_root = temporary_root / "extracted"
        extraction_root.mkdir()
        assemble_archive(root, manifest, archive_path)
        files = extract_verified_archive(archive_path, extraction_root)
        expected_paths = set(files)
        site_files(root, expected_paths)
        for name in sorted(files):
            destination = root / name
            destination.parent.mkdir(parents=True, exist_ok=True)
            shutil.copyfile(extraction_root / name, destination)
            destination.chmod(0o644)
        require(site_files(root, expected_paths) == expected_paths, "Final repository payload differs from the archive.")
        for name, digest in files.items():
            require(sha256_file(root / name) == digest, f"Final file checksum mismatch: {name}.")
        # Only the verified staging directory in this new checkout is removed.
        # The imported site, .git, and the import workflow remain untouched.
        require(not staging.is_symlink() and staging.resolve() == root / ".migration", "Staging path changed.")
        shutil.rmtree(staging)
    print(f"Imported {EXPECTED_FILES} verified files; archive SHA-256: {ARCHIVE_SHA256}.")
    print("Removed staging parts after verifying all copied files.")


def main() -> int:
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--root", type=Path, default=Path.cwd(), help="New repository checkout root")
    args = parser.parse_args()
    try:
        run(args.root)
    except (MigrationError, OSError, ValueError, zipfile.BadZipFile, subprocess.CalledProcessError) as error:
        print(f"Import aborted: {error}", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
