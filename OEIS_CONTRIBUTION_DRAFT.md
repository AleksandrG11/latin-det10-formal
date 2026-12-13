# Proposed OEIS A309985 contribution (not submitted)

**Scope:** additional lower-bound witness at n = 10. Do not replace a sequence term by an unproved maximum. Verify the current OEIS entry before submitting, because its example may have changed.

## Suggested comment

An order-10 Latin square on the symbols 1 through 10 with determinant 36990043200 is shown below. This exceeds the example 36860608125 recorded on 2026-08-06 by 129435075 (approximately 0.351147%). The existence theorem has been machine-checked in Lean; no claim of maximality, current record priority, or independent human review is made.

## Example

```
 5  6  4  3  8  9  1  2  7 10
 8  4  9  1  7  3  6  5 10  2
 9  2  5 10  3  8  7  1  6  4
10  9  3  6  2  1  4  7  5  8
 1 10  2  7  6  5  8  4  9  3
 3  5  8  2  1  7 10  6  4  9
 6  8  7  5  4 10  2  9  3  1
 2  1  6  9  5  4  3 10  8  7
 7  3  1  4 10  6  9  8  2  5
 4  7 10  8  9  2  5  3  1  6
```

## Reproducibility

- [Hexagon preprint](https://hexagonmath.org/2612.01277v1)
- [Zenodo deposit](https://doi.org/10.5281/zenodo.25070622)
- [Lean source and Comparator check](https://github.com/AleksandrG11/latin-det10-formal/tree/a1e2c3eb6c0f1873debe0a526e7a6211c966a8e8)
- [Successful three-kernel run](https://github.com/AleksandrG11/latin-det10-formal/actions/runs/49086435722)
- [Compact exact BigInt replay](replay_subset_dp.js): run `node replay_subset_dp.js`.

This proposed contribution records the same previously published witness, not another discovery. Substantial AI assistance was involved. Submitting contributor: Aleksandr Gaifi; human mathematical verification has not been established.

## Submission gate

OEIS contributor registration and acceptance of its Contributor's License Agreement are required. Check the live entry before submission: https://oeis.org/A309985. The latest OEIS record could not be independently retrieved in this pass; the comparison is explicitly dated to the example cited in the preprint.
