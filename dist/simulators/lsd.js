export default function run(a,cmp,swap,put){let n=a.length;
let mx=0;
for (let i=0; i<n; ++i) mx=Math.max(mx,a[i]);
let b=[];
let l=0;
let r=n;
for (let p=1; p<=mx; p*=10) {
  let count=Array(10).fill(0);
  for (let i=l; i<r; ++i) ++count[Math.floor(a[i]/p)%10];
  let pos=Array(10).fill(0);
  pos[0]=l;
  for (let k=1; k<10; ++k) pos[k]=pos[k-1]+count[k-1];
  for (let i=l; i<r; ++i) {
    let digit=Math.floor(a[i]/p)%10;
    b[pos[digit]++]=a[i];
  }
  for (let k=l; k<r; ++k) {
    put(k,b[k],20);
  }
  if (p>Math.floor(mx/10)) break;
}
}
