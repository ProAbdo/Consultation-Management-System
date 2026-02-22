"""Base interface for AI summary generation providers."""

from __future__ import annotations

from abc import ABC, abstractmethod


class BaseAISummaryService(ABC):
    """Strategy interface for summary generation services."""

    @abstractmethod
    def generate_summary(self, symptoms: str, diagnosis: str | None = None) -> str:
        """Generate consultation summary text."""
