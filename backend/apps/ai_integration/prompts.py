"""Prompt templates for AI-generated consultation summaries."""

from __future__ import annotations

SUMMARY_SYSTEM_PROMPT = (
    "You are a medical documentation assistant. Provide concise and clinically useful "
    "consultation summaries. Do not fabricate facts."
)

SUMMARY_USER_PROMPT_TEMPLATE = """
Create a structured consultation summary with these sections:
1. Clinical Summary
2. Key Findings
3. Suggested Next Steps

Symptoms:
{symptoms}

Diagnosis:
{diagnosis}
""".strip()
