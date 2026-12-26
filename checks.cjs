'use strict';
// Recompute the identities used at the sharp exponent.
const assert = require('node:assert/strict');
let exact = 0;
for (let d=2n; d<=200n; ++d) {
  const k=d-1n, a=d-2n;
  // sigma=a/2. Match R^{-1} and (R/lambda^k)^{(k-1)/(k+1)}
  // at R=lambda^sigma and verify the conjugate endpoints.
  assert.equal(a*(k+1n),(2n*k-a)*(k-1n));
  assert.equal(d+a,2n*k);
  exact+=2;
  for(let j=0n;j<=2n*k;++j) {
    // lambda=2^{-2}, R=2^{-j}; compare numerator exponents in base 2.
    const left=j*(k+1n), right=(2n*k-j)*(k-1n);
    assert.equal(left<=right,j<=a);
    ++exact;
  }
}
function simpson(g,a,b,n=512){
  assert.equal(n%2,0);
  const step=(b-a)/n;
  let sum=g(a)+g(b);
  for(let i=1;i<n;++i) sum+=(i%2?4:2)*g(a+i*step);
  return sum*step/3;
}
const rows=[];
for(const exponent of [5,9,15,21,27,33,39]) {
  // d=4. Report volumes divided by pi.
  const h=2**(-exponent), L=-Math.log(2*h);
  const cap = h*h*(1/2-h/3+h*h/16);
  const numerator=2*(7*h*h*L/32-5*h**3*(1/(2*h)-1)/192);
  const input=4*(h*L/4-h*h*(1/(2*h)-1)/16+
                 h**3*(1/(8*h*h)-1/2)/192);
  const capQuad = simpson(z=>4*z**3/3,0,h/2) +
    simpson(z=>simpson(r=>2*z*r-r*r,0,h,4),h/2,1);
  const numQuad = simpson(w=>{
    const z=Math.exp(w);
    return simpson(s=>2*(z-s)*(h-s)/z,0,h/4,4);
  },-L,0,8192);
  const inputQuad = simpson(w=>{
    const z=Math.exp(w);
    return simpson(s=>4*((z-s)/z)**2,0,h/4,4);
  },-L,0,8192);
  const error=Math.max(...[capQuad/cap,numQuad/numerator,inputQuad/input]
       .map(r=>Math.abs(r-1)));
  assert.ok(error<1e-10);
  rows.push({exponent,error,capOverH2:cap/(h*h),
    capAverageOverLog:numerator/(cap*L),inputOverHLog:input/(h*L),
    weakRatioLowerBound:(h/2)*(numerator/cap/2)**1.5/input});
}
console.log(JSON.stringify({exact,rows},null,2));
