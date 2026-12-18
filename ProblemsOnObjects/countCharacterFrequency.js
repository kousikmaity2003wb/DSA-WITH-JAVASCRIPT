const word = "javascript";
const frequency = {};
for (const char of word) {
  frequency[char] = (frequency[char] || 0) + 1;
}
console.log(frequency);
