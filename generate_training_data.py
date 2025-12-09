#!/usr/bin/env python3
"""
Utility script for building structured chatbot training data entries.

The default dataset currently includes an "admission requirements" response,
but the script can be extended by adding more TrainingEntry instances to the
`build_default_entries` function.
"""

from __future__ import annotations

import argparse
import json
from dataclasses import dataclass
from pathlib import Path
from typing import Any, Dict, List
import textwrap


@dataclass(frozen=True)
class TrainingEntry:
    """Represents a single chatbot training entry."""

    name: str
    keywords: List[str]
    response: str

    def to_payload(self) -> Dict[str, Any]:
        """Convert the entry to the serialized payload."""
        return {
            "keywords": self.keywords,
            "response": self.response,
        }


def build_default_entries() -> List[TrainingEntry]:
    """Return the built-in set of training entries."""
    requirements_response = textwrap.dedent(
        """
        <div class="info-section">
            <h3>Admission Requirements</h3>
            <p><strong>Academic Requirements:</strong></p>
            <ul>
                <li>Completed application form</li>
                <li>Official transcripts from previous 2-3 years</li>
                <li>Minimum GPA of 75% (B average) or equivalent</li>
                <li>Good academic standing</li>
            </ul>
            <br>
            <p><strong>English Language Requirements:</strong></p>
            <ul>
                <li>IELTS: Minimum 5.5 (or equivalent)</li>
                <li>TOEFL: Minimum 70 (or equivalent)</li>
                <li>Duolingo: Minimum 95 (or equivalent)</li>
                <li>English proficiency test may be waived for native speakers</li>
            </ul>
            <br>
            <p><strong>Required Documents:</strong></p>
            <ul>
                <li>✅ Application form</li>
                <li>✅ Academic transcripts (translated if not in English)</li>
                <li>✅ English proficiency test results</li>
                <li>✅ Passport copy</li>
                <li>✅ 2-3 Recommendation letters</li>
                <li>✅ Personal statement/essay</li>
                <li>✅ Application fee payment</li>
            </ul>
            <br>
            <p><strong>Additional Requirements for International Students:</strong></p>
            <ul>
                <li>Study permit (for students studying in Canada)</li>
                <li>Guardian information (if under 18)</li>
                <li>Medical insurance</li>
            </ul>
        </div>
        """
    ).strip()

    return [
        TrainingEntry(
            name="requirements",
            keywords=[
                "requirement",
                "need",
                "prerequisite",
                "qualification",
                "eligibility",
                "what do i need",
            ],
            response=requirements_response,
        )
    ]


def serialize_entries(entries: List[TrainingEntry]) -> Dict[str, Dict[str, Any]]:
    """Convert the list of training entries to a dictionary keyed by name."""
    return {entry.name: entry.to_payload() for entry in entries}


def format_payload(
    payload: Dict[str, Dict[str, Any]], minify: bool
) -> str:
    """Return the string representation for the dataset."""
    if minify:
        return json.dumps(payload, separators=(",", ":"))
    return json.dumps(payload, indent=2)


def write_output(text: str, output_path: Path | None) -> None:
    """Write the serialized dataset to disk or stdout."""
    if output_path:
        output_path.write_text(text, encoding="utf-8")
    else:
        print(text)


def build_parser() -> argparse.ArgumentParser:
    parser = argparse.ArgumentParser(
        description="Generate structured chatbot training data."
    )
    parser.add_argument(
        "-o",
        "--output",
        type=Path,
        help="Destination file path. Defaults to stdout when omitted.",
    )
    parser.add_argument(
        "--minify",
        action="store_true",
        help="Emit compact JSON instead of pretty printing.",
    )
    return parser


def main() -> None:
    args = build_parser().parse_args()
    entries = build_default_entries()
    payload = serialize_entries(entries)
    formatted = format_payload(payload, minify=args.minify)

    if args.output and not args.output.parent.exists():
        raise FileNotFoundError(
            f"Parent directory does not exist for output path: {args.output}"
        )

    write_output(formatted, args.output)


if __name__ == "__main__":
    main()
