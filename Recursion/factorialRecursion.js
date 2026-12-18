function factorial(number) {
  if (number <= 1) return 1; // Base case
  return number * factorial(number - 1);
}
console.log(factorial(5));
