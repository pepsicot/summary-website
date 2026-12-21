export default function run(a,cmp,swap,put){let n=a.length;
let g=n;
let changed=true;
while (g>1 || changed) {
  g=Math.max(1,Math.floor(g*10/13));
  changed=false;
  for (let j=g; j<n; ++j) {
    if ((cmp(j,j-g,10),a[j]<a[j-g])) {
      swap(j,j-g,11);
      changed=true;
    }
  }
}
}
