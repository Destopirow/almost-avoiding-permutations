#!/usr/bin/env python3
from functools import lru_cache
from math import comb, factorial

def conv(p, q):
    a = [0] * (len(p) + len(q) - 1)
    for i, v in enumerate(p):
        for j, w in enumerate(q):
            a[i+j] += v*w
    return a

@lru_cache(None)
def coeff(a, j):
    c = [1] * (a+1)
    c[a-1] += 1
    p = [1]
    for _ in range(j):
        p = conv(p, c)
    return p

def lc_diff(a, j, n):
    p = coeff(a, j)
    at = lambda i: p[i] if 0 <= i < len(p) else 0
    return at(n)**2 - at(n-1)*at(n+1)

def scaled_basis(D):
    # Coefficients of D! times the Lagrange basis at integers 0,...,D.
    rows = []
    for i in range(D+1):
        p = [(-1)**(D-i)*comb(D, i)]
        for j in range(D+1):
            if i != j:
                p = conv(p, [-j, 1])
        rows.append(p)
    return rows

def interpolate_1(L, y, scale):
    D = len(L)-1
    for j in range(D+1):
        c = sum(L[i][j]*y[i] for i in range(D+1))
        assert c >= 0 and c % scale == 0

def interpolate_2(L, y, scale):
    D = len(L)-1
    q = [[sum(L[i][k]*y[i][j] for i in range(D+1))
          for j in range(D+1)] for k in range(D+1)]
    for r in q:
        interpolate_1(L, r, scale)

def checks(j):
    D, A = 2*(j-1), 2*(j+1)
    L = scaled_basis(D)
    F, G = factorial(D), factorial(j-1)**2
    for a in range(3, A):
        assert all(lc_diff(a, j, n) >= 0 for n in range(j*a+1))
    count = 0
    for q in range(j+1):
        for s in range(-j, j+1):
            if q == 0 and s < 0 or q == j and s > 0:
                continue
            y = [G*lc_diff(A+u, j, q*(A+u)+s) for u in range(D+1)]
            interpolate_1(L, y, F)
            count += 1
    for q in range(j):
        # In final strip v=0 is exceptional; use v=w+1 for the ordinary cell.
        shift = int(q == j-1)
        y = [[G*lc_diff(A+u+w+shift, j, q*(A+u+w+shift)+j+1+u)
              for w in range(D+1)] for u in range(D+1)]
        interpolate_2(L, y, F**2)
        count += 1
    y = [G*lc_diff(A+u, j, j*(A+u)-j-1) for u in range(D+1)]
    interpolate_1(L, y, F)
    assert len(set(y)) == 1
    print("power", j, "base pieces",count,"slice scaled",y[0],"unscaled",y[0]//G)
    return count+1

assert sum(checks(j) for j in range(4,8)) == 304
