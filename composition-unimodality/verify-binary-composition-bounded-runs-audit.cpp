#include <algorithm>
#include <cassert>
#include <cstdint>
#include <cstdlib>
#include <iostream>
#include <numeric>
#include <string>
#include <vector>

using I=__int128_t;
using P=std::vector<I>;
std::string str(I n){
  if(!n)return "0";
  std::string s;
  while(n){s.push_back(char('0'+n%10));n/=10;}
  std::reverse(s.begin(),s.end());return s;
}
P conv(const P& a,const P& b){
  P r(a.size()+b.size()-1);
  for(std::size_t i=0;i<a.size();++i)
    for(std::size_t j=0;j<b.size();++j)r[i+j]+=a[i]*b[j];
  return r;
}
P C(int a){P r(a+1,1);++r[a-1];return r;}
bool logconc(const P& a){
  for(I x:a)if(x<=0)return false;
  for(std::size_t i=1;i+1<a.size();++i)if(a[i]*a[i]<a[i-1]*a[i+1])return false;
  return true;
}
bool unimodal(const P& a){
  bool failed=false;
  for(std::size_t i=1;i<a.size();++i){
    if(a[i]<a[i-1])failed=true;
    if(failed&&a[i]>a[i-1])return false;
  }
  return true;
}
P defect(const std::string& w){
  P D{1};int a=0;
  auto step=[&]{
    P b(a+3);++b[a+1];
    for(int i=0;i<=a;++i)++b[i+2];
    D=conv(D,b);
    a=0;
  };
  for(char c:w){if(c=='1')++a;else step();}
  step();return D;
}
P by_distinct_patterns(const std::string& w){
  P r(std::accumulate(w.begin(),w.end(),0,[](int m,char c){return m+c-'0';})+1);
  auto add=[&](auto&& self,int j,int wt)->void {
    ++r[wt];
    // For each distinct requested next symbol, find the first available
    // embedding position. Each pattern has only one generated branch.
    for(char c:{'1','2'}){
      int i=j;
      while(i<int(w.size())&&w[i]<c)++i;
      if(i<int(w.size()))self(self,i+1,wt+c-'0');
    }
  };
  add(add,0,0);return r;
}
void test_hosts(){
  unsigned count=0;
  for(int n=0;n<=10;++n)for(int i=0;i<(1<<n);++i){
    std::string w(n,'1');
    for(int j=0;j<n;++j)if((i>>j)&1)w[j]='2';
    P f=by_distinct_patterns(w),D=defect(w);
    assert(unimodal(f)&&unimodal(D)&&D.size()==f.size()+2);
    for(int j=0;j<int(D.size());++j){
      auto at=[&](int i)->I{return 0<=i && i<int(f.size())?f[i]:0;};
      assert(D[j]==I(j==0)-at(j)+at(j-1)+at(j-2));
    }
    ++count;
  }
  std::cout<<"host regression="<<count<<std::endl;
}
void test(int A,std::uint64_t expected,std::uint64_t expectedFinite){
  std::uint64_t count=0,nH=0;
  int power_count=0,dmax=0;
  I peak=0,peakFinite=0,mass=0;
  for(int a=3;a<=A;++a){
    P p{1};
    for(int e=1;e<=(a==3?5:7);++e){
      p=conv(p,C(a));
      if(e>=(a==3?3:4)){assert(logconc(p));++power_count;}
    }
  }
  auto descend=[&](auto&& self,int a,const P& q)->void{
    if(a<=A){
      P p=q;
      for(int e=0;e<(a==3?3:4);++e){
        self(self,a+1,p);
        if(e+1<(a==3?3:4))p=conv(p,C(a));
      }
      return;
    }
    ++count;
    assert(unimodal(q));
    int d=int(q.size())-1;
    dmax=std::max(dmax,d);
    P s(d+2);
    for(int i=0;i<=d;++i){s[i+1]=s[i]+q[i];peak=std::max(peak,q[i]);}
    mass=std::max(mass,s.back());
    auto get=[&](int i)->I{return 0<=i&&i<=d?q[i]:0;};
    auto sum=[&](int i)->I{return s[std::clamp(i,0,d+1)];};
    auto direct=[&](int h)->I {
      I prev=0,big=0;bool falling=false;
      for(int i=0;i<=d+h;++i){
        // Direct interval convolution plus the shifted spike of C_h.
        I v=sum(i+1)-sum(i-h)+get(i-h+1);
        assert(v>0);
        if(v<prev)falling=true;
        if(falling&&v>prev){
          std::cerr<<"not unimodal: d="<<d<<" h="<<h<<" index="<<i<<"\n";
          std::exit(1);
        }
        prev=v;big=std::max(big,v);
      }
      return big;
    };
    for(int h=A+1;h<=d+1;++h){++nH;peakFinite=std::max(peakFinite,direct(h));}
    bool falling=false;
    for(int i=1;i<=d+2;++i){
      const I delta=get(i)-get(i-1)-get(i-2);
      if(delta<0)falling=true;
      assert(!falling||delta<=0);
    }
    // Test the concrete first representative of the infinite tail independently.
    direct(std::max(A+1,d+2));
  };
  descend(descend,3,P{1});
  assert(count==expected&&nH==expectedFinite&&dmax==(A==8?96:153));
  std::cout<<"A="<<A<<" q="<<count<<" finite="<<nH<<" logconc="<<power_count
    <<" dmax="<<dmax<<" peakQ="<<str(peak)<<" peakQCH="<<str(peakFinite)
    <<" massQ="<<str(mass)<<std::endl;
}
int main(){
  test_hosts();
  test(8,3072,125970);
  test(10,49152,3317797);
}
