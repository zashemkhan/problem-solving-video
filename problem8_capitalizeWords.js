function capitalizationWords(str) {
  let words = str.split(" ");
  let result = [];
  for (let word of words) {
    result.push(word[0].toUpperCase() + word.slice(1));
  }

  let finalString = result.join(" ");
  console.log(finalString);
  return finalString;
}
capitalizationWords("hello world");
