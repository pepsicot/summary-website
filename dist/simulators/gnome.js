export default function run(a,cmp,swap,put){let n=a.length;
let j=1;
while (j<n) {
  if (j==0 || (cmp(j,j-1,6),a[j]>=a[j-1])) ++j;
  else {
    swap(j,j-1,8);
    --j;
  }
}
}
