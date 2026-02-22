"""Factories for patients tests."""

from __future__ import annotations

import factory

from apps.patients.models import Patient


class PatientFactory(factory.django.DjangoModelFactory):
    """Factory for creating patient instances in tests."""

    class Meta:
        model = Patient

    full_name = factory.Faker("name")
    date_of_birth = factory.Faker("date_of_birth", minimum_age=18, maximum_age=90)
    email = factory.Sequence(lambda n: f"patient{n}@example.com")
