function reverseInPlace(values) {
  let left = 0;
  let right = values.length - 1;
  while (left < right) {
    const temporary = values[left];
    values[left] = values[right];
    values[right] = temporary;
    left++;
    right--;
  }
  return values;
}

function copyArray(values) {
  const copy = [];
  let index = 0;
  while (index < values.length) {
    copy.push(values[index]);
    index++;
  }
  return copy;
}

function copyInReverse(values) {
  const copy = [];
  let index = values.length - 1;
  while (index >= 0) {
    copy.push(values[index]);
    index--;
  }
  return copy;
}

const numbers = [23, 4, 5, 6, 19, 20, 7, 8];
console.log("Reversed in place:", reverseInPlace([...numbers]));
console.log("Copied:", copyArray(numbers));
console.log("Copied in reverse:", copyInReverse(numbers));
