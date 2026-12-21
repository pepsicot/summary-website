export default function run(a,cmp,swap,put){let n=a.length;
function quick(self,l,r) {
  if (l>=r) return;
  let p=l;
  for (let j=l; j<r; ++j) {
    if ((cmp(j,r,8),a[j]<a[r])) {
      if (j!=p) swap(j,p,9);
      ++p;
    }
  }
  if (p!=r) swap(p,r,13);
  self(self,l,p-1);
  self(self,p+1,r);
};
quick(quick,0,n-1);
}
