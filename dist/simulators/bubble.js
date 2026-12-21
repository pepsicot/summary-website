export default function run(a,cmp,swap,put){let n=a.length;
for (let end=n-1; end>0; --end) {
  for (let j=0; j<end; ++j) {
    if ((cmp(j,j+1,6),a[j]>a[j+1])) swap(j,j+1,6);
  }
}
}
