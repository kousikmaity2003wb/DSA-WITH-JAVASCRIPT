const number = 29;
let isPrime = number > 1;
for (let i = 2; i <= Math.sqrt(number); i++) {
  if (number % i === 0) {
    isPrime = false;
    break;
  }
}
console.log(isPrime ? "Prime" : "Not prime");
