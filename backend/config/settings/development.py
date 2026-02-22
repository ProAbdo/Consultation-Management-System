"""Development settings."""

from __future__ import annotations

from .base import *  # noqa: F403,F401
from .base import env

DEBUG = env.bool("DEBUG", default=True)
