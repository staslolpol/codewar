function stray(numbers) {
  if (numbers[0] !== numbers[1] && numbers[0] !== numbers[2]) {
    return numbers[0];
  }
  
  const last = numbers.length - 1;
  if (numbers[last] !== numbers[last - 1] && numbers[last] !== numbers[last - 2]) {
    return numbers[last];
  }

  for (let i = 1; i < last; i++) {
    if (numbers[i] !== numbers[i - 1] && numbers[i] !== numbers[i + 1]) {
      return numbers[i];
    }
  }
}
