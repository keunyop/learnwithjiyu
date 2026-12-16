// Keep original question and answer snapshots independent of catalog expansion.
const original = new Set([
  'g0-count','g0-patterns','g0-letters','g1-add','g1-subtract','g1-rhymes',
  'g2-sums','g2-sequences','g2-endmarks','g3-sums','g3-groups','g3-contractions',
  'g4-products','g4-divide','g4-verbs','g5-products','g5-fractions','g5-area',
  'g5-imagery','g6-percent','g6-solve','g6-context','g7-integers','g7-equations','g7-transitions'
]);
// New math units have dedicated independent oracles in the primary and
// intermediate suites. Keep exercising the structure and code roundtrips here.
const dedicated = id => !original.has(id) && id!=='g6-mixed';
module.exports={original,dedicated};
