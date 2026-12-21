export default function run(a,cmp,swap,put){let n=a.length;
for (let t=0; t<n; ++t) {
  for (let j=t%2; j+1<n; j+=2) {
    if ((cmp(j,j+1,6),a[j]>a[j+1])) swap(j,j+1,6);
  }
}
}
