export default function run(a,cmp,swap,put){let n=a.length;
let b=[];
for (let w=1; w<n; w*=2) {
  for (let l=0; l<n; l+=2*w) {
    let m=Math.min(l+w,n);
    let r=Math.min(l+2*w,n);
    let i=l;
    let j=m;
    for (let k=l; k<r; ++k) {
      if (i<m && (j==r || (cmp(i,j,12),a[i]<=a[j]))) b[k]=a[i++];
      else b[k]=a[j++];
    }
    for (let k=l; k<r; ++k) {
      put(k,b[k],16);
    }
  }
}
}
