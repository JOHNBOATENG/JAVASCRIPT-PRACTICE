// Count upward while adding 5 to each value.
let number = 0;
while (number < 10) {
  console.log(number + 5);
  number++;
}

// Sum all values in an array.
const values = [1, 2, 3, 4, 5, 6, 7, 8, 9];
let index = 0;
let total = 0;
while (index < values.length) {
  total += values[index];
  index++;
}
console.log("Sum:", total);

// Count down from 5 to 1.
let countdown = 5;
while (countdown > 0) {
  console.log(countdown);
  countdown--;
}

// Skip 6 with continue, then stop before 9 with break.
const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9];
index = 0;
while (index < numbers.length) {
  const current = numbers[index];
  index++;
  if (current === 6) continue;
  if (current === 9) break;
  console.log(current);
}
