function findLargest(values) {
  if (values.length === 0) return null;
  let largest = values[0];
  let index = 1;
  while (index < values.length) {
    if (values[index] > largest) largest = values[index];
    index++;
  }
  return largest;
}

function findSmallest(values) {
  if (values.length === 0) return null;
  let smallest = values[0];
  let index = 1;
  while (index < values.length) {
    if (values[index] < smallest) smallest = values[index];
    index++;
  }
  return smallest;
}

function findSecondLargest(values) {
  let largest = -Infinity;
  let secondLargest = -Infinity;
  let index = 0;
  while (index < values.length) {
    const value = values[index];
    if (value > largest) {
      secondLargest = largest;
      largest = value;
    } else if (value < largest && value > secondLargest) {
      secondLargest = value;
    }
    index++;
  }
  return secondLargest === -Infinity ? null : secondLargest;
}

const numbers = [23, 2, 3, 4, 5, 19, 39, 12, 1];
console.log("Largest:", findLargest(numbers));
console.log("Smallest:", findSmallest(numbers));
console.log("Second largest distinct value:", findSecondLargest(numbers));

