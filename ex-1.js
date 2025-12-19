let words = ["hello", "world"];

function getWordLengths(words) {
  // Start coding here

  return words
  .map((word) => word.length);

}

console.log(getWordLengths(words)); // Output: [5, 5]
