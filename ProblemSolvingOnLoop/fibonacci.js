const count = 7;
let first = 0;
let second = 1;
const sequence = [];
for (let i = 0; i < count; i++) {
  sequence.push(first);
  [first, second] = [second, first + second];
}
console.log(sequence);
