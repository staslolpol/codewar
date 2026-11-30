function accum(s) {
  let result = "";

  for (let i = 0; i < s.length; i++) {
    for (let j = 0; j <= i; j++) {
      if (j === 0) {
        result += s[i].toUpperCase();
      } else {
        result += s[i].toLowerCase();
      }
    }

    if (i < s.length - 1) {
      result += "-";
    }
  }

  return result;
}
