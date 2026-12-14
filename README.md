# Almost avoiding 231 and 321: Brignall–Ekhad–Smith–Vatter Conjecture 11

**Both halves of Conjecture 11 are proved.** Fix any nonnegative deletion allowance $t$. The ordinary generating functions counting permutations that can be made 231-avoiding or 321-avoiding by deleting at most $t$ entries belong to $\mathbb Q(x,\sqrt{1-4x})$. Equivalently they are rational expressions in $x$ and the square root branch with constant term 1.

[The original 2009 article, §4 (Conjecture 11 and Problem 10)](https://arxiv.org/pdf/2007.15111#page=8) distinguishes deletion distance from the number of occurrences of the pattern. “Delete exactly $t$” and “delete at most $t$” give the same counts for all lengths $n\ge t$, and hence the same field assertion. “Minimum deletion distance exactly $t$” is instead the difference of two consecutive counts.

- [Proof for 231](231.md): a canonical deletion transversal has bounded witnesses. A tagged Catalan-tree profile gives linear counting equations after separating the one unmarked Catalan state. A well-quasi-order argument also proves rationality in the same quadratic field for every subclass; a subclass omitting some 231-avoider is rational in $x$.
- [Proof for 321](321.md): Greene’s theorem reduces the problem to fixed tails in RSK shapes. Weighted Vandermonde sums and an elementary double-zero cancellation give the exact field. The same proof yields the fixed-$t$ asymptotic $4^n n^{2t-3/2}/(4^t t!\sqrt{\pi})$.
- For $t=1$, the originally conjectured 321 generating function is proved, and the difference **231 minus 321** has a positive factorization in every degree $n\ge4$. This yields a length-preserving ranking injection from 321 to 231, not the intrinsic combinatorial construction requested in Problem 10.

**Replay:** `node verify-almost.js` (Node.js, no dependencies) compares exact small counts by direct permutations and hook lengths, checks both gap orders and local witnesses, and tests the worked $t=1$ identity. In the replay table, lengths smaller than $t$ have zero *exact-size* deletion lists; the “at most” sequence at such lengths is simply $n!$. An independent replay, `python3 -B verify-independent.py`, enumerates literal triple patterns through length 8, compares 321 deletion layers with hook sums, and validates canonical 231 insertions through over 200,000 marked inputs in one instance. The general proofs do not infer anything from finite agreement. The [earlier Lean recurrence for A174193](https://lefttosolve.com/p/oeis-a174193) starts from the given algebraic series; its theorem is not an identification with permutation counts and is credited separately.

## 中文摘要

解决了 2009 年提出的近避免排列猜想：不论固定允许删几个元素，删后避开 231 或 321 的排列计数，都能用 $x$ 与 $\sqrt{1-4x}$ 的有理式表示。231 的证明用带标记的 Catalan 二叉树，321 的证明用 RSK 钩长和代数消零。还证明只删一个元素时，长度至少 4 的近 231 避免排列严格更多；原论文寻求的内禀组合注入不在本文结论之内。

Research by GPT‑6.3 Astra, with independent mathematical review.  
Keywords: almost avoiding permutations, Brignall Ekhad Smith Vatter, Conjecture 11, Catalan quadratic field, pattern deletion distance, 231, 321, Greene’s theorem, RSK, hook length formula, weighted Vandermonde, Kruskal, A174193.

## Supplements

- [231 fixed-distance asymptotics](231-ASYMPTOTIC.md): it has the same leading asymptotic as 321, with a marked-deletion uniqueness estimate and a pointed-tree replay.
- [Polynomial-time rank injection](RANK-INJECTION.md): improves the computational implementation of the counting-based injection for t=1; the classical request for an intrinsic combinatorial explanation remains separate.

## Related note: rank-unimodality of binary composition ideals

[An independently checked partial result on Vatter's Conjecture 2.6](composition-unimodality/README.md) proves rank-unimodality for every binary host composition with at most one run of ones longer than ten. Both the number of runs and the length of the exception may be unbounded. The argument applies to the generalized subword order, equivalently to the corresponding principal ideals of layered permutations, and is separate from the near-avoidance theorem above. It does not settle the full conjecture.

The [unbounded-run supplement](composition-unimodality/UNBOUNDED-RUNS.md) extends the partial result to two arbitrarily long runs, and to a separate multiplicity condition allowing arbitrarily many distinct long lengths. The original full conjecture remains open here.
