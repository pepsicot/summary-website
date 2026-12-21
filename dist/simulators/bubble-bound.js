export default function run(a,cmp,swap,put){let n=a.length;
let end=n-1;
while (end>0) {
  let last=0;
  for (let j=0; j<end; ++j) {
    if ((cmp(j,j+1,8),a[j]>a[j+1])) {
      swap(j,j+1,9);
      last=j;
    }
  }
  end=last;
}
}
