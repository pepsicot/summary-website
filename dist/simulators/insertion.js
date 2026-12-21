export default function run(a,cmp,swap,put){let n=a.length;
for (let i=1; i<n; ++i) {
  let j=i;
  while (j>0 && (cmp(j,j-1,6),a[j]<a[j-1])) {
    swap(j,j-1,7);
    --j;
  }
}
}
