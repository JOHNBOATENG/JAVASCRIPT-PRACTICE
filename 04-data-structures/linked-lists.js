function findIndexWhile(values, target) {
  let index = 0;
  while (index < values.length && values[index] !== target) index++;
  return index < values.length ? index : -1;
}

function firstGreaterThan(values, target) {
  let index = 0;
  while (index < values.length && values[index] <= target) index++;
  return index < values.length ? { value: values[index], index } : null;
}

function firstEven(values) {
  let index = 0;
  while (index < values.length && values[index] % 2 !== 0) index++;
  return index < values.length ? values[index] : null;
}

const numbers = [11, 13, 4, 15, 20, 4, 11];
console.log("Index of 20:", findIndexWhile(numbers, 20));
console.log("First value above 15:", firstGreaterThan(numbers, 15));
console.log("First even value:", firstEven(numbers));
