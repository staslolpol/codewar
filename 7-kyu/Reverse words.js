function reverseWords(str) {
  let words = str.split(" ");
  let result = [];
  for (let i = 0; i < words.length; i++) {
    let reversedWord = words[i].split("").reverse().join("");
    
    result.push(reversedWord);
  }

  return result.join(" ");
}
