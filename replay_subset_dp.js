// Exact subset-DP determinant replay. Node.js 18+, no dependencies.
const A = [[5,6,4,3,8,9,1,2,7,10],[8,4,9,1,7,3,6,5,10,2],[9,2,5,10,3,8,7,1,6,4],[10,9,3,6,2,1,4,7,5,8],[1,10,2,7,6,5,8,4,9,3],[3,5,8,2,1,7,10,6,4,9],[6,8,7,5,4,10,2,9,3,1],[2,1,6,9,5,4,3,10,8,7],[7,3,1,4,10,6,9,8,2,5],[4,7,10,8,9,2,5,3,1,6]];
function det(a) {
  const n = a.length, d = Array(1 << n).fill(0n);
  d[0] = 1n;
  for (let s = 0; s < (1 << n); s++) {
    let r = 0;
    for (let q = s; q; q &= q - 1) r++;
    if (r === n) continue;
    for (let j = 0; j < n; j++) if (!(s & (1 << j))) {
      let p = 0;
      for (let q = s >> (j + 1); q; q &= q - 1) p++;
      d[s | (1 << j)] += BigInt(a[r][j]) * (p % 2 ? -d[s] : d[s]);
    }
  }
  return d[(1 << n) - 1];
}
function latin(a) {
  const valid = r => r.slice().sort((a,b) => a-b).join(",") === "1,2,3,4,5,6,7,8,9,10";
  return a.length === 10 && a.every(valid) && a[0].every((_,j) => valid(a.map(r => r[j])));
}
function check(ok, description) {
  if (!ok) throw new Error(description);
  console.log("PASS:", description);
}
check(latin(A), "Latin property");
check(det(A) === 36990043200n, "exact determinant 36990043200");
const swap = A.map(r => r.slice());
[swap[0], swap[1]] = [swap[1], swap[0]];
check(det(swap) === -36990043200n, "row-swap sign");
const trans = A[0].map((_, i) => A.map(r => r[i]));
check(det(trans) === 36990043200n, "transpose invariance");
const bad = A.map(r => r.slice());
bad[0][0] = bad[0][1];
check(!latin(bad), "invalid Latin square rejected");
