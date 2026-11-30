function isIsogram(str) {
  str = str.toLowerCase();
  
  for (let j = 0; j < str.length; j++) {
    for (let i = j + 1; i < str.length; i++) {
      if (str[j] === str[i]) {
        return false;
      }
    }
  }
  
  return true;
}
