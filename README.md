# An explicit order-10 Latin square determinant witness

A finite theorem: there exists a 10 × 10 integer matrix with all entries in 1–10, injective rows and columns, and determinant 36,990,043,200. This is a formalization of the [published witness](https://hexagonmath.org/2612.01277v1), not a claim of maximality or historical priority.

## Reproduction

The pinned Lean 4.36.0 / Mathlib project includes a fully proved `LatinDet10.lean`, separate statement `Challenge.lean` and solution `Solution.lean`, and Comparator configuration. The deliberate `sorry` in Challenge is the unproved specification only; the Solution uses no unproved axioms. The identical proof and Comparator files passed the [three-kernel check in the originating project](https://github.com/AleksandrG11/pair-covering-design-lab/actions/runs/49085974097). The standalone repository also passed Lean, NanoDa and con-ron and its axiom audit: [successful verification](https://github.com/AleksandrG11/latin-det10-formal/actions/runs/49086435722), tested commit `a1e2c3eb6c0f1873debe0a526e7a6211c966a8e8`.

`python verify.py` independently checks the integer triangular certificate and rejects corrupted matrices, with no extra packages.

## Provenance and scope

Submitting contributor and project maintainer: Aleksandr Gaifi. The research, code and formalization were developed with substantial AI assistance; independent human proof review and personal mathematical understanding are not established. This repository is a standalone copy of already-public proof materials; it is not a new discovery or an independent registration. The metadata draft is not yet eligible for submission to Palomar because the repository license has not been selected. No new license grant is asserted.

## External submission preparation

- [OEIS A309985 proposed contribution](OEIS_CONTRIBUTION_DRAFT.md) — exact matrix and citation details; not submitted or accepted.
- [Compact JavaScript BigInt determinant replay](replay_subset_dp.js) — no dependencies; checks the determinant, Latin property, row-swap sign, transpose invariance, and rejection of an invalid matrix.
- [Palomar metadata draft](formalization.draft.yaml) — updated with the successful Comparator run. Licence selection and submission remain outstanding.
