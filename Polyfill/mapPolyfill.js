// Educational map implementation
function myMap(array, callback) {
  const result = [];
  for (let i = 0; i < array.length; i++) {
    result.push(callback(array[i], i, array));
  }
  return result;
}
console.log(myMap([1, 2, 3], (number) => number * 2));
