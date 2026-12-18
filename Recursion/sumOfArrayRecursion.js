function sumArray(numbers, index = 0) {
  if (index === numbers.length) return 0;
  return numbers[index] + sumArray(numbers, index + 1);
}
console.log(sumArray([1, 2, 3, 4]));
