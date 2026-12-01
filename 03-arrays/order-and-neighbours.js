function isAscending(values) {
  let index = 0;
  while (index < values.length - 1) {
    if (values[index] > values[index + 1]) return false;
    index++;
  }
  return true;
}

function hasAdjacentDuplicate(values) {
  let index = 0;
  while (index < values.length - 1) {
    if (values[index] === values[index + 1]) return true;
    index++;
  }
  return false;
}

const numbers = [2, 4, 5, 7, 11, 11];
console.log("Ascending:", isAscending(numbers));
console.log("Has adjacent duplicates:", hasAdjacentDuplicate(numbers));