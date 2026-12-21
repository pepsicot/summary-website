export default function run(a,cmp,swap,put){let n=a.length;
for (let i=1; i<n; ++i) {
  let lo=0;
  let hi=i;
  while (lo<hi) {
    let m=lo+Math.floor((hi-lo)/2);
    if ((cmp(i,m,9),a[i]<a[m])) hi=m;
    else lo=m+1;
  }
  for (let j=i; j>lo; --j) {
    swap(j,j-1,13);
  }
}
}
