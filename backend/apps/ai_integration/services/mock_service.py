"""Mock AI service implementation for local and test environments."""

from __future__ import annotations

import time

from .base import BaseAISummaryService


class MockAISummaryService(BaseAISummaryService):
    """Mock implementation that returns deterministic realistic summaries."""

    def generate_summary(self, symptoms: str, diagnosis: str | None = None) -> str:
        """Return a generated-looking summary with a short artificial delay."""
        time.sleep(0.2)
        diagnosis_text = diagnosis.strip() if diagnosis else "Not yet confirmed"
        return (
            "Clinical Summary:\n"
            f"Patient presented with {symptoms.strip()}.\n\n"
            "Key Findings:\n"
            f"- Working diagnosis: {diagnosis_text}\n"
            "- Symptoms are consistent with a non-emergent clinical presentation.\n\n"
            "Suggested Next Steps:\n"
            "- Continue monitoring symptom progression.\n"
            "- Reassess in follow-up if symptoms worsen or persist."
        )
