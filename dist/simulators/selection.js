export default function run(a,cmp,swap,put){let n=a.length;
for (let i=0; i<n-1; ++i) {
  let m=i;
  for (let j=i+1; j<n; ++j) {
    if ((cmp(j,m,7),a[j]<a[m])) m=j;
  }
  if (m!=i) swap(i,m,9);
}
}
