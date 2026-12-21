export default function run(a,cmp,swap,put){let n=a.length;
function sift(i,end) {
  while (2*i+1<end) {
    let j=2*i+1;
    if (j+1<end && (cmp(j,j+1,7),a[j]<a[j+1])) ++j;
    if ((cmp(i,j,8),a[i]>=a[j])) break;
    swap(i,j,9);
    i=j;
  }
};
for (let i=Math.floor(n/2)-1; i>=0; --i) sift(i,n);
for (let e=n-1; e>0; --e) {
  swap(0,e,15);
  sift(0,e);
}
}
