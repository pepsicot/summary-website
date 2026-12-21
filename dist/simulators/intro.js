export default function run(a,cmp,swap,put){let n=a.length;
let limit=0;
for (let k=n; k>1; k=Math.floor(k/2)) limit+=2;
function intro(self,l,r,d) {
  if (l>=r) return;
  if (r-l<4) {
    for (let i=l+1; i<=r; ++i) {
      let j=i;
      while (j>l && (cmp(j,j-1,11),a[j]<a[j-1])) {
        swap(j,j-1,12);
        --j;
      }
    }
    return;
  }
  if (d==0) {
    function sift(i,end) {
      while (2*i+1<end) {
        let j=2*i+1;
        if (j+1<end && (cmp(l+j,l+j+1,22),a[l+j]<a[l+j+1])) ++j;
        if ((cmp(l+i,l+j,23),a[l+i]>=a[l+j])) break;
        swap(l+i,l+j,24);
        i=j;
      }
    };
    let size=r-l+1;
    for (let i=Math.floor(size/2)-1; i>=0; --i) sift(i,size);
    for (let e=size-1; e>0; --e) {
      swap(l,l+e,31);
      sift(0,e);
    }
    return;
  }
  let m=l+Math.floor((r-l)/2);
  if ((cmp(l,m,37),a[l]>a[m])) swap(l,m,37);
  if ((cmp(l,r,38),a[l]>a[r])) swap(l,r,38);
  if ((cmp(m,r,39),a[m]>a[r])) swap(m,r,39);
  if (m!=r) swap(m,r,40);
  let p=l;
  for (let j=l; j<r; ++j) {
    if ((cmp(j,r,43),a[j]<a[r])) {
      if (j!=p) swap(j,p,44);
      ++p;
    }
  }
  if (p!=r) swap(p,r,48);
  self(self,l,p-1,d-1);
  self(self,p+1,r,d-1);
};
intro(intro,0,n-1,limit);
}
