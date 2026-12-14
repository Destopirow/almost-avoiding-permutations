# The 231 side has the same fixed-t leading asymptotic

This probabilistic counting supplement is independent of the
algebraicity proof. For each fixed $t\ge1$, the number of
permutations made 231-avoiding by at most t deletions satisfies
$$
 |\operatorname{Av}_n(231)^{+t}|=
   \binom nt^2 t!\,C_{n-t}\big(1+O_t(n^{-1/2})\big)
 \sim\frac{4^n n^{2t-3/2}}{4^t t!\sqrt\pi}.
$$
Moreover, all but a proportion $O_t(n^{-1/2})$ of the marked
representations have the marked set as the unique size-t
deletion set. Thus the leading asymptotic agrees with that
proved separately for 321. No inequality comparing the two
classes at general t is being claimed.

## 1. Uniform marked construction and a sufficient witness

Let $m=n-t$. A marked representation chooses a uniform
231-avoider $\beta$ of size m, uniformly chooses t marked
positions and t marked values, and uniformly matches these
positions and values; the other entries standardize to $\beta$.
There are precisely $M=\binom nt^2 t!C_m$ such representations.

For one uniformly sampled mark, its position gap $p$ and
value gap $v$ in the unmarked $\beta$ are independent and
uniform on $\{0,\ldots,m\}$, and independent of $\beta$.
Indeed, choosing the t positions is equivalent to a uniform
weak composition of t into $m+1$ gap multiplicities. The
expected multiplicities at all gaps coincide. The analogous value
multiset is independent, and uniform matching picks a uniformly
random one of its t value ranks independently of the positional
tag before averaging the value multiset.

Put $r=t+1$. If each mark participates in r different 231
patterns with all their *other* points unmarked and pairwise
disjoint (for that mark), every repairing deletion set of size
at most t must include that mark. Otherwise it would have
to hit r disjoint pairs. Therefore if all marks pass this
sufficient witness test, the marked set is the unique repair
of size at most t. It suffices to bound failure probability
$O_t(m^{-1/2})$ for one uniformly sampled mark, and use the
union bound. Then $M-|\operatorname{Av}_n(231)^{+t}|$ is no
larger than the number of failing representations.

## 2. Low value gaps

In the first p unmarked positions at least $p-v$ of the
values are greater than the inserted mark. If fewer than r
disjoint increasing pairs can be extracted, deleting the
points of a maximal disjoint family (at most $2(r-1)$
points) leaves a decreasing sequence. Hence the position-gap
mark is a suitable last point of r 231 occurrences whenever
$$
   p-v> \operatorname{LDS}(\beta)+2(r-1).
$$
Under the maximum binary-tree decomposition of $\beta$, an
inversion consists of an ancestor followed by a descendant in
its right subtree. Therefore a decreasing chain is a chain
of ancestors, and $\operatorname{LDS}(\beta)$ is at most the
tree height plus one. The mean height for a uniformly random
Catalan binary tree is $O(\sqrt m)$ by
[Flajolet–Odlyzko (1982), *The average height of binary trees and other simple trees*](https://algo.inria.fr/flajolet/Publications/FlOd82height.pdf#page=30).
This bounds the expected thickness of the low-gap exceptional
band by $O_t(\sqrt m)$.

## 3. High value gaps

The position gaps of $\beta$ correspond exactly to the
external leaves of its full binary tree, in inorder. Let D be
the depth of the chosen leaf, and $M_k$ be the number of
internal vertices of the ancestor subtree at height k above
it, for $1\le k\le D$. If one reads the root-to-leaf directions
backwards (from the leaf upward), look first for r left steps,
then for r right steps. Stop at height K when this succeeds.
A left-step ancestor root lies after the gap; a right-step
ancestor root lies before it. The r chosen right-step roots
are higher ancestors than all the chosen left-step roots, so
each of those right-step vertices is greater in value than
each of those left-step vertices. They form r disjoint
inversions across the gap, in the subtree of size $M_K$.

Each subtree is a contiguous interval in both position and
value orders. Its value start is no larger than its position
start: when descending to the left child the two starts change
equally; when descending to the right child the position start
gains one more, because the parent root precedes the right
child in position but is maximal in value. Thus all vertices
of the subtree containing this gap have value at most
$p+M_K$. If $v\ge p+M_K$, the inserted mark is larger than
both points in every chosen inversion, giving the desired
r disjoint pairs for 231, with the mark the middle (largest)
entry.

## 4. Pointed Catalan bounds and independent directions

Let $L_{a,k}$ count full ordered binary trees with a internal
nodes and a marked leaf of depth k. The k-path contributes
one arbitrary sibling subtree at each level and two orientation
choices. Thus
$$
 \sum_a L_{a,k}x^a=(2xC(x))^k.
$$
For $1\le k\le a$, the Catalan-power coefficient identity
(e.g. Lagrange inversion in $C=1+xC^2$) gives
$$
 L_{a,k}=2^k\frac{k}{2a-k}\binom{2a-k}{a-k}
          \ll k4^a a^{-3/2}.
$$
The constant can be absolute uniformly in k, by the bound on
the largest binomial coefficient of degree $2a-k\ge a$.
For k=0 only the empty tree contributes.
There are $(m+1)C_m$ pointed trees of size m. To have
$D\ge k,M_k=a$, graft one of the $L_{a,k}$ pointed
subtrees at any marked leaf of a tree of size $m-a$.
The resulting exact count is $L_{a,k}(m-a+1)C_{m-a}$.
From the elementary Catalan estimates this implies
$$
 \Pr(D<k)\ll k^2/m,\qquad
 \mathbb E[M_k\,1_{\{D\ge k\}}]
   \ll k\sqrt m
       \sum_{a=1}^m \frac{1}{\sqrt{a(m-a+1)}}
   \ll k\sqrt m .
$$

Conditionally on D and all the ancestor subtree sizes,
the D directions along the pointed path are independent fair
bits. Reflecting the two children at any chosen path ancestor
and tracking the pointed leaf is a bijection of the pointed
trees preserving these invariants, and flips that one direction
without changing the other directions. (Even when the unpointed
child trees coincide, the tracked leaf is moved to the other
child, so the direction does change.)
Extend the upward string after reaching the root with independent
fair bits. The stopping time $K$ of r left bits followed by
r right bits now has the same finite-mean/second-moment law
conditional on D and the sizes; it is the sum of $2r$
geometric waiting times with success probability one half.
If $p_k=\Pr(K=k)$, it follows that
$$
 \Pr(K>D)=\sum_k p_k\Pr(D<k)=O_t(1/m),\qquad
 \mathbb E[M_K\,1_{\{K\le D\}}]
    =\sum_kp_k\mathbb E[M_k\,1_{\{D\ge k\}}]
    =O_t(\sqrt m).
$$

## 5. Completion

On $K\le D$, the low-gap and high-gap tests together leave at
most
$$
     M_K+\operatorname{LDS}(\beta)+2r+1
$$
possible value gaps unaccounted for. Divide their expected number
by $m+1$ using the independent uniform value-gap law.
Together with $\Pr(K>D)$, the failure probability per mark
is $O_t(m^{-1/2})$. The union bound over the fixed t marks
proves the uniqueness and count. Finally Stirling's asymptotic
for $C_{n-t}$ gives the displayed constant. The only external
asymptotic input beyond the elementary Catalan estimates is the
classical uniform binary-tree mean height bound, in Section 2.

### Independent finite checks

Run `node verify-pointed.js`. It verifies conditioned path direction counts, the weighted pointed-tree counting identities, and explicit cross-gap inversion pairs for every leaf of every binary tree through size 9. The theorem above is mathematical, not based on that finite check.
