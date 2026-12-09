function longest(s1, s2) {
  let combined = s1 + s2;
  let unique = [];

  for (let i = 0; i < combined.length; i++) {
    if (!unique.includes(combined[i])) {
      unique.push(combined[i]);
    }
  }

  return unique.sort().join('');
}
