from itertools import permutations,combinations
from math import comb,factorial,prod
from functools import cache
from collections import Counter

def tails(m, cap=None):
    if m==0:
        yield ()
        return
    if cap is None: cap=m
    for a in range(min(m,cap),0,-1):
        for t in tails(m-a,a):yield (a,)+t

@cache
def hook(la):
    n=sum(la)
    den=1
    for i,b in enumerate(la):
        for j in range(b):
            den*=b-j+sum(c>j for c in la[i+1:])
    assert factorial(n)%den==0
    return factorial(n)//den

def literal(n):
    tps=[(a,b,c,(1<<a)|(1<<b)|(1<<c)) for a,b,c in combinations(range(n),3)]
    A=Counter(); B=Counter()
    for p in permutations(range(n)):
        z=[[],[]]
        for a,b,c,h in tps:
            if p[b]>p[a]>p[c]: z[0].append(h)
            if p[a]>p[b]>p[c]: z[1].append(h)
        for C,q in zip((A,B),z):
            for t in range(n+1):
                W=[sum(1<<i for i in U) for U in combinations(range(n),t)]
                if any(all(h&w for h in q) for w in W):
                    C[t]+=1;break
    return A,B

Ds=[]
small={}
for n in range(9):
    p,q=literal(n)
    small[n]=p,q
    cnt=Counter()
    for la in tails(n):cnt[sum(la[2:])]+=hook(la)**2
    assert cnt==q
    Ds.append(sum(p[t]-q[t] for t in range(2)))
    print(n,tuple(p[t] for t in range(5)),tuple(q[t] for t in range(5)))
assert Ds==[0,0,0,0,1,8,43,199,859]

def satp(P,D):
    return not any(all(i not in D for i in e) for e in P)
def positions_and_values(n,t):
    # Generate decorated Catalan permutation via all two-gap interleavings, not by deleting from the output.
    m=n-t
    for beta in permutations(range(m)):
        if any(beta[b]>beta[a]>beta[c] for a,b,c in combinations(range(m),3)):
            continue
        for unmarked_pos in combinations(range(n),m):
            k=tuple(i for i in range(n) if i not in unmarked_pos)
            for values in combinations(range(n),m):
                rem=tuple(i for i in range(n) if i not in values)
                for other in permutations(rem):
                    out=[None]*n
                    for pos,i in zip(unmarked_pos,beta):out[pos]=values[i]
                    for pos,i in zip(k,other):out[pos]=i
                    yield tuple(out),k

for n,t in [(7,2),(7,3),(8,2)]:
    tests=list(combinations(range(n),t))
    triples=list(combinations(range(n),3))
    masks=[sum(1<<i for i in U) for U in tests]
    ids={U:h for U,h in zip(tests,masks)}
    ts=[(a,b,c,(1<<a)|(1<<b)|(1<<c)) for a,b,c in triples]
    # Memoize earlier lists for the same output, since many markings can represent it.
    @cache
    def canonical(p):
        edges=[h for a,b,c,h in ts if p[b]>p[a]>p[c]]
        return next(u for u in masks if all(u&h for h in edges))
    accepted=set()
    checked=0
    for p,k in positions_and_values(n,t):
        checked+=1
        if canonical(p)==ids[k]:
            assert p not in accepted
            accepted.add(p)
    assert len(accepted)==canonical.cache_info().currsize
    assert len(accepted)==sum(small[n][0][i] for i in range(t+1))
    print('decorated 231',n,t,checked,len(accepted))
