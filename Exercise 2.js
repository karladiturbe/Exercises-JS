//Exercise 2

//2.1
let numbers = [1, 2, 4, 5];
  for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i] * 2);
};

//2.2
let doubleNumbers = [];
for (let i = 0; i < numbers.length; i++) {
  doubleNumbers.push(numbers[i] * 2);
};
const printDoubleNumbers = (array) => console.log(array);
printDoubleNumbers(doubleNumbers);

//2.3
let values = numbers.map(num => num * 2);
const doubleValues = (newValues) => console.log (newValues);
doubleValues(values);