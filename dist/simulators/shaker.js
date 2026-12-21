export default function run(a,cmp,swap,put){let n=a.length;
for (let l=0; l<Math.floor(n/2); ++l) {
  for (let j=l; j<n-l-1; ++j) {
    if ((cmp(j,j+1,6),a[j]>a[j+1])) swap(j,j+1,6);
  }
  for (let j=n-l-2; j>l; --j) {
    if ((cmp(j,j-1,9),a[j]<a[j-1])) swap(j,j-1,9);
  }
}
}
