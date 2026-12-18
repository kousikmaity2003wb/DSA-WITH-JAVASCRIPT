function calculate(a, b, callback) {
  return callback(a, b);
}
console.log(calculate(10, 5, (x, y) => x + y));
