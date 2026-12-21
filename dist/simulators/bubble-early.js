export default function run(a,cmp,swap,put){let n=a.length;
for (let end=n-1; end>0; --end) {
  let changed=false;
  for (let j=0; j<end; ++j) {
    if ((cmp(j,j+1,7),a[j]>a[j+1])) {
      swap(j,j+1,8);
      changed=true;
    }
  }
  if (!changed) break;
}
}
