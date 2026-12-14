function removeSmallest(numbers) {
  let result = [...numbers]; 
  let min = Math.min(...numbers);

  for (let i = 0; i < result.length; i++) {
    if (result[i] === min) {
      result.splice(i, 1); 
      break; 
    }
  }

  return result;
}
