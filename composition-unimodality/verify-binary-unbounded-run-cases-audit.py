#!/usr/bin/env python3
from itertools import accumulate
from math import comb

def conv(a,b):
    r = [0]*(len(a)+len(b)-1)
    for i,x in enumerate(a):
        for j,y in enumerate(b):
            r[i+j] += x*y
    return r

def C(a):
    r = [1]*(a+1)
    r[a-1] += 1
    return r

def mulC(p,h):
    n = len(p)
    s = [0,*accumulate(p)]
    return [s[min(i+1,n)] - s[max(i-h,0)] + (p[i-h+1] if 0 <= i-h+1 < n else 0)
            for i in range(n+h)]

def lc(a):
    return all(b*b >= x*y for x,b,y in zip(a,a[1:],a[2:]))

def uni(a):
    down = False
    for x,y in zip(a,a[1:]):
        if y < x:
            down = True
        elif y > x and down:
            return False
    return True

def third(Q):
    d = len(Q)-1
    B = max(10,d+7)
    for h in range(10,B):
        p = Q
        for _ in range(3):
            p = mulC(p,h+1)
        assert uni(p)
    # Build the signed, finite template vectors by ordinary multiplication.
    p = Q
    coeff, mass, moment = [],[],[]
    for j in range(4):
        c = [comb(3,j)*x for x in p]
        coeff.append(c)
        mass.append(sum(c))
        moment.append(sum(i*x for i,x in enumerate(c)))
        p = conv(p,[1,-1,-1])
    # Each breakpoint of the j-th window is j*h+t-1. The earlier
    # windows contribute through their masses and exact first moments.
    af = []
    for j,c in enumerate(coeff):
        front = local = 0
        for t,x in enumerate(c):
            slope = sum((j-k)*mass[k] for k in range(j))
            intercept = local + sum(t*mass[k]-moment[k] for k in range(j))
            af.append((slope,intercept))
            front += x
            local += front
    reps = {B}
    for a,b in af:
        if a:
            root_floor = (-b)//a
            reps.update(x for x in range(root_floor-1,root_floor+2) if x >= B)
    for h in reps:
        saw_minus = False
        for a,b in af:
            v = a*h+b
            if v < 0:
                saw_minus = True
            else:
                assert not saw_minus or v == 0
    return B-10,len(reps)

def profiles(a=3,p=(1,)):
    if a==11:
        yield p
        return
    m = 3 if a==3 else 4
    for i in range(m):
        yield from profiles(a+1,p)
        if i < m-1:
            p = conv(p,C(a))

profs = lcs = pair = 0
small, reps = third((1,))
for q in profiles():
    profs+=1
    if lc(q):
        lcs += 1
        continue
    d = len(q)-1
    for h in range(10,max(10,d+5)+1):
        p = mulC(q,h+1)
        for delta in range(d+6):
            assert uni(mulC(p,h+delta+1))
            pair += 1
    x,y = third(q)
    small += x
    reps += y
assert (profs,lcs,pair,small,reps)==(49152,49055,32243,1354,464)
print(profs,'residuals',lcs,'LC',pair,'compressed pairs',small,'small triples',reps,'affine sign reps')
