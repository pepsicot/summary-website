export default function run(a,cmp,swap,put){let n=a.length;
for (let g=Math.floor(n/2); g>0; g=Math.floor(g/2)) {
  for (let i=g; i<n; ++i) {
    let j=i;
    while (j>=g && (cmp(j,j-g,7),a[j]<a[j-g])) {
      swap(j,j-g,8);
      j-=g;
    }
  }
}
}
