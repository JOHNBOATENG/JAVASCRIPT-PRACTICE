function countMatching(values, predicate) {
  let count = 0;
  let index = 0;
  while (index < values.length) {
    if (predicate(values[index])) count++;
    index++;
  }
  return count;
}

function filterEvens(values) {
  const result = [];
  let index = 0;
  while (index < values.length) {
    if (values[index] % 2 === 0) result.push(values[index]);
    index++;
  }
  return result;
}

function hasNegative(values) {
  let index = 0;
  while (index < values.length) {
    if (values[index] < 0) return true;
    index++;
  }
  return false;
}

const numbers = [11, 13, 4, 15, 20, 4, 11, -1];
console.log("Even values:", filterEvens(numbers));
console.log("Values below 10:", countMatching(numbers, value => value < 10));
console.log("Contains a negative:", hasNegative(numbers));