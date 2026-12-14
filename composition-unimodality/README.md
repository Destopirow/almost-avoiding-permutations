# Principal ideals of binary compositions: a bounded-run theorem

Research note, 14 December 2026 · MSC 05A05, 05A17, 06A07

**Theorem.** In the generalized subword order on compositions, let the host composition have all parts in $\{1,2\}$ and at most one run of 1s longer than ten. Its principal ideal is rank-unimodal. Both the number of runs and the length of the exceptional run are unbounded. There is also a direct proof with threshold two that needs no finite checks.

**中文摘要。** 在 Vatter 的组成偏序猜想中，若顶端组成只由 1 和 2 构成，且至多一段连续的 1 超过十个，则逐秩计数先不减、后不增。组成的总长度、段数、例外段长度都没有上限。证明结合一般归纳与可复算的有限多项式检验；这不是对整个猜想的解答。

**Keywords:** Vatter Conjecture 2.6, generalized subword order, binary compositions, principal downsets, rank-unimodality, layered permutation patterns, log-concavity, exact polynomial certificate.

Vatter's [DMTCS article, Conjecture 2.6](https://dmtcs.episciences.org/en/articles/17543/download) (arXiv:2602.16355v4) asks about all principal ideals, even nonbinary ones. Zhang–Zhang [arXiv:2611.28619v2, Theorem 1.1](https://arxiv.org/html/2611.28619v2) prove the one-descent and bitonic cases; their Lemma 2.1 is the maximum-splitting identity used below. Yonezu's [Zenodo preprint 23954556](https://zenodo.org/records/23954556), indexed as aiXiv:2611.00543, concerns hosts $(a,b)^m$ and reports AI-assisted checking; this note does not depend on its core argument. The [Davis et al. examples](https://itsdavis.com/solved-conjectures/results/mcnamara-steingrimsson-rank-unimodality/proof/) disprove rank-unimodality for certain **intervals** (nonempty bottom), not the principal-ideal conjecture; their §Exact coefficients also uses the binary greedy prefix recurrence for the witness. The results here allow arbitrarily many descents and do not establish the conjecture for all binary hosts.

## 1. Multiplicative defect and rank equivalence

An element below $w=(w_1,\dots,w_n)$ is a composition $u$ admitting an increasing index embedding with $u_j\le w_{i_j}$; identical subwords count once. The rank is the sum of parts. Write $F_w(x)=\sum_{u\preceq w}x^{|u|}$ and include the empty composition.

Let
$$
S_a=1+x+\cdots+x^a,\qquad B_a=x^{a+1}+x^2 S_a,\qquad
P_w=1+(x+x^2-1)F_w .
$$
When $w=1^a2v$, greedy first-letter placement, or Zhang–Zhang's maximum formula, gives
$$
 F_{1^a2v}=S_a+B_a F_v,\qquad
 1+(x+x^2-1)S_a=B_a.
$$
The first identity follows directly by counting a leading run of 1s or a 2 in the greedy embedding. For example the inverse prefix block transition contains $1^{a+1}$ and each of $2,12,\dots,1^a2$ as prefixes using the host block's final 2; smaller terminal 1-runs give $S_a$. Thus
$$
 P_{1^a2v}=B_a P_v,\qquad
 P_{1^{a_0}2\,1^{a_1}2\cdots2\,1^{a_k}}=\prod_{j=0}^k B_{a_j}.
$$
Internal runs of length zero are allowed. In particular arbitrary permutations of the run lengths preserve both rank polynomials, and $P_w$ has nonnegative coefficients. It is convenient to ignore shifts in products: $B_0=x(1+x)$, and for $a\ge1$ let
$$
 C_a=S_a+x^{a-1},\qquad B_a=x^2 C_a.
$$
Both $C_1=2+x$ and $C_2=(1+x)^2$, and the factor $1+x$ for a zero run, are log-concave.

## 2. An exact transfer from defect unimodality to rank unimodality

Let $F=F_v$, $P=1+(x+x^2-1)F$, and use $f_i,p_i$ for coefficients, extended by zero. In every positive degree
$$
 f_i-f_{i-1}=f_{i-2}-p_i.
$$
Suppose $F,P$ are unimodal. If $L\ge1$ is the first mode of $F$, then
$$
 p_L<f_{L-2}\le f_{L-1}\le p_{L+1}
$$
by the strict rise at $L$, nondecrease up to $L$, and nonincrease after it. Hence $p_i$ is nondecreasing through $L+1$, since an already-decreasing unimodal $P$ could not have that strict rise.

For $a\ge1$ set $G=C_a F$. At index $a+k$ its first difference is
$$
 f_{k+a}+f_{k+1}-f_k-f_{k-1}
 =
 f_{k+a}-p_{k+1}\quad(k\ge0).
$$
For $k<0$ the first expression is nonnegative. For $k\ge0$ with $k+a\le L$, all involved $f$ are nondecreasing, so the first expression is again nonnegative. For $k\le L$ with $k+a>L$, the last expression is nonincreasing as $k$ increases: $f_{k+a}$ is on the decreasing tail and $p_{k+1}$ is still nondecreasing. For $k\ge L+1$, $f_{k+a}\le f_{k-1}$ and $f_{k+1}\le f_k$, so the sign is nonpositive. When $L=0$, only $k=0$ has an undetermined sign and the same conclusion holds. Thus $B_a F=x^2G$ is unimodal. When $a=0$ this already follows from strong unimodality of $1+x$.

Adding $S_a$ preserves the conclusion: the sum is nondecreasing through rank $a$, and at the boundary the coefficient of $B_aF$ at $a+1$ exceeds its coefficient at $a$ plus 1 by $f_{a-1}\ge0$ for $a\ge1$ (calculate with $B_a=x^{a+1}+x^2S_a$, $f_0=1$). For $a=0$ the first two coefficients are 1. Thus **if the defect polynomials of all run-boundary suffixes are unimodal, the host rank polynomial is unimodal** by starting from the final 1-run and adding blocks. This transfer does not assert that every positive quotient by $1-x-x^2$ is unimodal.

The threshold-two theorem already follows directly: place the exceptional run at the end by the multiset identity; the final run has interval polynomial $S_a$. In all other steps $B_0,B_1,B_2$ are log-concave, so $B_aF$ is unimodal and the same boundary check applies.

## 3. Finite reduction for the threshold-ten theorem

For $3\le a\le10$, direct integer convolution checks that $C_3^3$ and $C_a^4$ for $4\le a\le10$ are log-concave, with no gaps. Hence they can be stripped in arbitrary numbers from a defect product and restored by discrete strong unimodality (Keilson–Gerber, [Some Results for Discrete Unimodality, JASA 1971](https://doi.org/10.1080/01621459.1971.10482273)). For completeness, if $c$ is a log-concave kernel without internal zeros and $\Delta f=A-B$ separates positive from negative differences of a unimodal sequence, every index in $A$ precedes every index in $B$. The ordered $2\times2$ Toeplitz minors of $c$ are nonnegative by log-concavity and contiguous support. Multiplying such inequalities by $A(i)B(j)$ and summing over $i<j$ gives $(c*A)(t')(c*B)(t)\le(c*A)(t)(c*B)(t')$ for $t<t'$. Once $\Delta(c*f)(t)<0$ this inequality excludes a later positive difference, including at zero endpoints. This is the discrete convolution fact used both here and in §2. 

After ignoring shifts and stripping the log-concave factors of types $0,1,2$ too, all residual products with one optional exceptional run have the form
$$
 Q=\prod_{a=3}^{10} C_a^{e_a}\quad\text{or}\quad Q C_H,\qquad
 e_3<3,\;\ e_4,\dots,e_{10}<4,\;\ H>10.
$$
There are $3\cdot4^7=49152$ possible $Q$, with degree $d\le153$. For $10<H\le d+1$, check the coefficient differences of $Q C_H$ directly. For $H\ge d+2$, writing $q_i=[x^i]Q$, the first difference of this product at index $H+k$ is
$$
 q_{H+k}+q_{k+1}-q_k-q_{k-1}.
$$
For ranks below $H-1$ it is nonnegative, and at $H-1$ the spike contributes a positive constant. At indices $H+k$ for $k\ge0$, $q_{H+k}=0$, so the required sign pattern is determined by the **single finite sequence** $(q_i-q_{i-1}-q_{i-2})_{i\ge1}$, independent of $H$. Include zeros all the way to index $d+2$ and ignore zero differences when counting sign changes. This is a proof reduction, not a truncation in the exceptional run length.

Run `node verify-bounded-binary-composition-runs.js 10` ([exact JavaScript checker](verify-bounded-binary-composition-runs.js)). The verifier uses only BigInt, checks the displayed log-concavity, all $49,152$ values of $Q$ and their Fibonacci-difference condition, and $3,317,797$ exceptional finite $H$ cases. It checks powers $3,4,5$ for $C_3$ and powers $4,5,6,7$ for each $C_a$ with $4\le a\le10$ as a stronger sanity check (the initial power is sufficient for stripping). All pass (initial log-concavity checks: 31). The shorter threshold-eight replay uses $3,072$ residual products and $125,970$ exceptional finite cases. Thus the defect polynomial of every suffix in the claimed family is unimodal, and §2 proves the theorem. No step counts multiple embeddings as different patterns.

## Independent verification

The [standalone C++ checker](verify-binary-composition-bounded-runs-audit.cpp) uses signed 128-bit coefficients, an independent sliding-window product, and direct distinct-subword enumeration for 2,047 small hosts. It replayed all 49,152 residual products and 3,317,797 finite exceptional cases, checked the common tail and the first representative of each infinite family, and agreed with the JavaScript checker. The small-host enumeration checks the polynomial identities only; it is not used to extrapolate the theorem.

```sh
g++ -O3 -std=c++17 verify-binary-composition-bounded-runs-audit.cpp -o verify-binary-runs
./verify-binary-runs
```

## Supplement: unbounded exceptional runs

[Two further binary families](UNBOUNDED-RUNS.md) are now proved: up to two runs of ones longer than ten, both of unrestricted length; or any number of occurring lengths above ten, each used at least four times except possibly one. The supplement includes the uniform log-concavity certificate and a standalone replay. None of these results claims the entire binary case.
