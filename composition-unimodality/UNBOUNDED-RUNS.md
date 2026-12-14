# Binary composition ideals with unbounded 1-run lengths

Research supplement, 14 December 2026 · MSC 05A05, 05A17, 06A07.

**Theorem.** We work in the generalized subword order of Vatter's [DMTCS article, Conjecture 2.6](https://dmtcs.episciences.org/en/articles/17543/download), counting distinct subwords of a host composition by the sum of their parts. Assume the host alphabet is $\{1,2\}$. The principal ideal is rank-unimodal under either condition below:
1. At most two runs of 1s have length greater than 10, with these two lengths arbitrary and possibly different.
2. Among the lengths greater than 10 that actually occur, each has multiplicity at least four, **except possibly one** length whose multiplicity is arbitrary. The number and magnitudes of different large lengths with multiplicity at least four are unbounded.

The proof uses the defect product and transfer lemma of [the bounded-run theorem](README.md) (itself based on Zhang–Zhang [arXiv:2611.28619v2, Lemma 2.1](https://arxiv.org/html/2611.28619v2)). This does not assert the arbitrary binary conjecture. Usual strictly alternating $(2,1)^m$ is just a much smaller special case.

**中文摘要。** 二值组成的顶端序列只含 1 和 2。若最多两段连续 1 超过十（两段可任意长且不同），则主下闭集的秩计数单峰。另一个充分条件是：超过十的已出现段长中，除至多一种之外，每种至少出现四次。两类结果均不限制总长度，也未解决整个 Vatter 猜想。

**Keywords:** Vatter Conjecture 2.6, binary composition ideals, arbitrary 1-run lengths, rank-unimodality, discrete strong unimodality, uniform log-concavity, exact certificates.

## 1. Setup

For a run of length $a\ge1$, the defect factor absent a monomial shift is $C_a=1+x+\cdots+x^a+x^{a-1}$; for a zero run it is $1+x$. The defect of the whole word is, up to shift, the product of these factors. Arbitrary permutations of the 1-run lengths preserve the host rank polynomial. The earlier transfer proves rank-unimodality whenever the defects for the run-boundary suffixes in some such ordering are all unimodal. We use discrete strong unimodality (Keilson–Gerber [JASA 1971](https://doi.org/10.1080/01621459.1971.10482273)): adjoining a log-concave polynomial with no internal gaps preserves unimodality. The earlier note includes a direct Toeplitz proof.

Remove log-concave factors of types 0, 1, 2; then remove groups of three type-3 factors and groups of four each of types 4 through 10, all log-concave by exact convolution. There remain $49,152$ possible products $Q$ of bounded factors, of degree $d\le153$. Exactly $49,055$ of them are themselves log-concave. The residual monotone checks below can be restricted to the other 97 once the unrestricted exceptional product is proved unimodal.

## 2. Two arbitrary exceptional factors

For the exceptional products alone, there is a useful **analytic** lemma: $C_a C_b$ is unimodal for all $3\le a\le b$. Let $q_i=[x^i]C_b$, extended by zero. The first difference at index $a+k$ of this product is $q_{a+k}+q_{k+1}-q_k-q_{k-1}$. Before $k=0$ it is nonnegative, also at $k=0$. For $1\le k\le b-3$ it equals $q_{a+k}-1$, hence is nonnegative until $a+k>b$ and nonpositive afterward. At $k=b-2$ it is zero since $a+b-2>b$; at every later index it is nonpositive. The case $b=3$ has the empty intermediate range. Hence all log-concave $Q$ need not be retested.

Now fix a residual $Q$ and let the two exceptions be $H\le K$, with $H,K>10$. Put $c=x+x^2-1$, $h=H-1$, and $\delta=K-H$. The first difference generating function is
$$
 (1-x)QC_H C_K
 =\frac{Q}{1-x}
  -x^h\frac{cQ}{1-x}
  -x^{h+\delta}\frac{cQ}{1-x}
  +x^{2h+\delta}\frac{c^2Q}{1-x}.
$$
The four finite-prefix templates tend to constants by index $d+4$, and are zero at negative indices. Their start points are $0,h,h+\delta,2h+\delta$, with gaps $h,\delta,h$. If a gap is larger than $d+5$, compressing it to $d+5$ deletes only repetitions of a constant value in the first-difference sequence: in the deleted open segment all earlier templates have reached their constant tails and all later templates are zero. One can do this separately at the three gaps, and equal compression of the first and third retains the form of the start points. To preserve $h\ge10$, use instead $\max(d+5,10)$ for those two gaps. The existence of a strictly negative difference before a strictly positive one is unchanged, including if a repeated constant is zero. This reduces **both** unrestricted lengths to finite ranges $10\le h\le\max(d+5,10)$ and $0\le\delta\le d+5$ for every fixed $Q$.

The script verifies all 32,243 compressed cases belonging to all 97 non-log-concave residuals. All give only the unimodal sign pattern. Together with the earlier one-exception theorem, this proves unimodality of every suffix defect in condition (1). Independently, for threshold 2 instead of 10 the same condition with two arbitrary exceptions is entirely analytic: all other factors are log-concave and the exceptional product just proved suffices.

## 3. Arbitrary multiplicities using a uniform log-concavity certificate

For **every** $a\ge3$ and $j\ge4$, $C_a^j$ is log-concave. It suffices to prove this for $j=4,5,6,7$, by factoring any larger exponent in this range of sizes and using closure of log-concavity under convolution. For these four fixed powers the exact coefficient formula is
$$
 f_j(n)=\mathbf1_{\{n=j(a-1)\}}+
 \sum_{\ell=0}^{j-1}\sum_{b=0}^{j-\ell}
 (-1)^b\binom{j}{\ell}\binom{j-\ell}{b}
 \binom{n-(\ell+b)a+\ell-b+j-\ell-1}{j-\ell-1},
$$
where a term with $n-(\ell+b)a+\ell-b<0$ is by convention zero, even when the displayed binomial has lower index zero. This is the binomial expansion of $(S_a+x^{a-1})^j$ and the standard coefficient formula for $S_a^{j-\ell}$.

For $a\ge2(j+1)$, breakpoints for the three values $f_j(n-1),f_j(n),f_j(n+1)$ lie in strips of width $2j+1$ around the multiples of $a$. The script checks every boundary $n=q a+s$ with $-j\le s\le j$ and $0\le n\le ja$ using the nonnegative parameter $a-2(j+1)$. Between strips put
$$
 a=2(j+1)+u+v,\qquad n=qa+j+1+u,\qquad u,v\in\mathbb Z_{\ge0}.
$$
Here the binomial activation tests are fixed by the strip, since the terms turn on at $n=(\ell+b)a+b-\ell$; the unique all-spike term is handled on the boundary and one additional slice described next. On each strip or boundary, the program computes the exact polynomial $((j-1)!)^2(f_j(n)^2-f_j(n-1)f_j(n+1))$ in the nonnegative parameters. **All monomial coefficients are nonnegative** in the 300 base polynomials. There is one additional all-spike slice in each power: in the last interior strip $q=j-1$, along $v=0$ we have $n=ja-j-1$ and $f_j(n+1)$ contains the unique all-spike choice at $ja-j$. No other interior point touches this choice: at $q<j-1$ all three indices are below it, and at $q=j-1,v\ge1$ they are again below it. The boundary cases use the explicit delta at their literal indices. On the missing $v=0$ slice, correcting $f_j(n+1)$ by 1 makes the four scaled log-concavity differences constant at $33840,14785920,8405337600,6588960940800$ respectively. Independently, reversing $C_a^j$ gives $(S_a+x)^j$. The three reversed indices on this slice are $j,j+1,j+2$, and for $a\ge2j+2$ these equal the corresponding coefficients of $(1/(1-x)+x)^j$. Their unscaled differences are $940,25670,583704,12710187$, respectively. The verifier checks these four additional polynomials, so the certificate covers 304 local pieces or slice corrections. The smaller values $3\le a<2(j+1)$ are ordinary finite convolution checks. No sampling at large $a$ is used for the uniform claim.

It remains to allow up to **three copies of a single arbitrary length** $H>10$ alongside the bounded factors. Powers one and two are covered by §2 and the previous note. For the triple, its first-difference sequence after multiplying by residual $Q$ has generating function
$$
 (1-x)QC_H^3 = \frac{Q(1-c x^h)^3}{(1-x)^2},\qquad h=H-1 .
$$
So it is the sum of four templates starting at $0,h,2h,3h$. Each template is the double prefix sum of a finite coefficient vector; extend it as a piecewise-linear real function by using $(n-t+1)_+$ for each coefficient at index $t$. It is affine after its last breakpoint, and the last breakpoint relative to its start has index at most $d+6-1$. For $h\ge d+7$, the breakpoint windows are strictly separated. The derivative values on their full list of breakpoints, in fixed order, are therefore affine integer functions of $h$: each earlier template is on its affine tail, each later template zero. The first difference is affine between these breakpoints and zero after the last. A strict negative before a strict positive must appear already among the ordered breakpoint values (use affine interpolation on the corresponding intervals). Test $h$ at the lower bound, and at the integer floor of every zero of one of these affine functions and its two neighboring integers, omitting values below the lower bound. This covers all possible sign vectors for integer $h$; between roots no sign can change. The remaining $10\le h<d+7$ are checked directly.

For the triple the checker handles $Q=1$ as well, proving the exceptional triple alone is unimodal, so it only needs the 97 non-LC residuals plus the base $Q=1$. At threshold 10 there are 1,354 small parameter checks and 464 affine sign-cell representatives, all passing. This finite proof does not require $H$ itself to be bounded.

Finally use the multiset symmetry to order the recursion, starting with the bounded run sizes, then processing each high-multiplicity large size as one consecutive group, and processing the optional low-multiplicity large size last. Completed high-multiplicity groups are log-concave via the uniform theorem above. At any intermediate suffix there is only one unfinished length above 10 and any count below four of that length is handled by the one-, two-, and three-copy results. Completed groups of size at least four are always log-concave. This proves every necessary suffix defect is unimodal and gives (2).

## Replay

Use `node verify-binary-unbounded-run-cases.js` ([source](verify-binary-unbounded-run-cases.js), no dependencies) for threshold 10. A threshold from 3 through 10 may be supplied as an argument for the residual checks. The uniform power certificate is unchanged. Exact polynomial calculations use pairs of degree indices packed with a slot base 32; total degrees at most 12 make this encoding injective. All coefficients in the verification are BigInts. No use is made of the empirical weight-56 regression or of the AI-assisted stricter alternating-family preprint in the proof.

## Independent verification

A separate implementation reconstructed the 304 bounded-degree log-concavity pieces from literal coefficient data, used direct polynomial products for all compressed two-exception checks, and evaluated the same-length triple tail using template masses and first moments. The independently checked counts agree with the note. The corner involving the all-spike term was checked both as an exact polynomial and by coefficient reversal; it is an explicit part of the certificate above.

Replay the independent checks with Python 3 (standard library, with assertions enabled):

```sh
python3 -B verify-binary-unbounded-power-audit.py
python3 -B verify-binary-unbounded-run-cases-audit.py
```

The [coefficient check](verify-binary-unbounded-power-audit.py) and [exceptional-run check](verify-binary-unbounded-run-cases-audit.py) are independent of the JavaScript program.
