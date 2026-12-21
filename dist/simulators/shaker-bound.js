export default function run(a,cmp,swap,put){let n=a.length;
let left=0;
let right=n-1;
while (left<right) {
  let last=left;
  for (let j=left; j<right; ++j) {
    if ((cmp(j,j+1,9),a[j]>a[j+1])) {
      swap(j,j+1,10);
      last=j;
    }
  }
  right=last;
  for (let j=right; j>left; --j) {
    if ((cmp(j,j-1,16),a[j]<a[j-1])) swap(j,j-1,16);
  }
  ++left;
}
}
