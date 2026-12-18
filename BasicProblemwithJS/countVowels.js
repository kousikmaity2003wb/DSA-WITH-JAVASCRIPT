const text = "javascript";
const vowels = "aeiou";
let count = 0;
for (const char of text.toLowerCase()) {
  if (vowels.includes(char)) count++;
}
console.log("Vowels:", count);
