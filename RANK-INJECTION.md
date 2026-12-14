# A polynomial-time rank-based injection for the t=1 comparison

This supplement addresses the literal existence of a computable
length-preserving map in the direction of Problem 10 of
[Brignall–Ekhad–Smith–Vatter, §4](https://arxiv.org/pdf/2007.15111#page=8).
It uses the proved coefficientwise inequality and two
nonnative enumeration orders. It is not a local or structural
pattern bijection and is not proposed as the combinatorial
explanation intended by the question.

For every n the two proved generating functions satisfy
$$
 |\operatorname{Av}_n(231)^{+1}|
 -|\operatorname{Av}_n(321)^{+1}|
 =[x^n]\,\frac{x^4 C(x)^4}{2(1-x)}
       \left(\frac3{\sqrt{1-4x}}-1\right)\ \ge0 .
$$
All factors on the right have nonnegative power-series
coefficients and the difference is strictly positive for $n\ge4$.

**Source order and rank.** Order the allowed RSK shapes of size n
lexicographically (they have at most two rows or have a singleton
third row), then order the two standard tableaux of each shape.
The latter order is recursively by the corner containing the
largest label, fixing any order of the allowed corners. A
corner block has size $f^{\lambda\setminus\{c\}}$ by erasing the
largest entry, so hook lengths give exact block sizes for
ranking/unranking an individual tableau. A pair of tableaux
is ranked as a product of the two orders. Shape-block sizes
are $(f^\lambda)^2$. Thus the zero-based rank of the input
permutation among the source is explicitly computable, with
polynomially many steps in n (including RSK).

**Target order and unrank.** Use the finite marked-profile
grammar in [the 231 proof](231.md) for t=1, with canonical deletion
labels. Fix total orders of its finitely many accepted final
profiles, sentinel choices and root-label/child-profile choices.
For every state precompute its size-n coefficient by the
root/left/right recursion; this coefficient recurrence uses
only smaller sizes and integer convolutions. This takes
polynomially many arithmetic operations in n for the fixed
finite grammar. For an accepted tree of size $n-1$, each
root block also specifies its left size; its number of trees
is the product of the two precomputed child coefficients.
Select the root block containing the given rank, divide its
within-block rank by the right child coefficient, and recurse
with quotient and remainder. Reconstruct the unique marked
permutation by the gap labels; its mark is canonical, so its
unmarked permutation is unique in the target ordering. For
$n=0$ simply map the empty permutation to itself. The
arithmetic has polynomial-size integer operands, since the
count of permutations is at most $n!$.

Map the source object to the target object with the same
zero-based rank. The inequality above guarantees it is defined,
all lengths are preserved, and equality of outputs implies
equality of source ranks. The construction needs no factorial
enumeration and has a polynomial-time inverse on its image.
The constants in the generic target grammar are large; this
is a complexity statement, not a claim of a compact searching
implementation.
