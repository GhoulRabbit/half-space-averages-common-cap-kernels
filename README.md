# Sharp bounds for half-space averages and common-cap kernels

Zirun Nie · Qiuzhen College, Tsinghua University · Version 1.0, 27 December 2026

[Paper](https://ghoulrabbit.github.io/half-space-averages-common-cap-kernels/paper.pdf) · [Repository PDF](paper.pdf) · [Source](paper.tex) · [Checksums](SHA256SUMS)

For every finite log-concave density in dimension d ≥ 2, the half-space maximal operator is bounded uniformly exactly for q > 2−2/d. We obtain the sharp interval for the common-cap kernel and its single-scale versions.

The weighted cap estimate holds without a common volume scale. In dimension three the kernel is bounded exactly for 4/3 < q < 4. A circular cone gives sharpness in dimensions at least three. In the plane the obstruction is a square. We distinguish the operator estimates from the two-scale conjecture in [Bárány and Reitzner](https://doi.org/10.1016/j.aim.2010.04.012).

## Verification

Compile paper.tex with XeLaTeX until the references stabilize. The fonts are Times New Roman and TeX Gyre Termes Math. The paper gives mathematical proofs. This version does not include a Lean formalization.

See the [verification notes](VERIFICATION.md) and the [recorded output](results.json) of the [arithmetic and quadrature checks](checks.cjs).

## Problem and version links

[The common-cap problem for random convex hulls and the earlier L² estimate of Vázquez Velasco](https://github.com/aadrianvv/kiwi-math-slopdrop/blob/69279361e565ff31d9214a0658c08e4cbc53d80b/results/discrete-geometry-and-tilings/r191-barany-reitzner-variance/PROOF.md) · [Paper page](https://ghoulrabbit.github.io/half-space-averages-common-cap-kernels/) · [Version 1.0](https://github.com/GhoulRabbit/half-space-averages-common-cap-kernels/tree/v1.0) · [Citation](CITATION.cff)

For which exponents are half-space averages and common-cap visibility operators bounded on convex bodies or log-concave measures? Divide by the least mass of a half-space containing x and y. The resulting integral operator is uniformly bounded exactly between 2−2/d and its conjugate, with the same open range for visibility at a single mass scale. At the lower endpoint even weak type fails. A weighted inequality for convex caps uses an exchange of endpoints between two parallel sections.

对任意有限对数凹密度，所有包含给定点的半空间平均的上确界恰在 q>2−2/d 时有统一的 Lᵠ 界。用同时容纳两点的半空间最小质量的倒数作积分核，有界范围恰为该指数与其共轭指数之间的开区间。单一尺度的可见区域也有相同的临界指数。

Zirun Nie. Sharp bounds for half-space averages and common-cap kernels. Preprint, version 1.0, 27 December 2026. https://github.com/GhoulRabbit/half-space-averages-common-cap-kernels/tree/v1.0
