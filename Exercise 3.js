//Exercise 3

//3.1
let sumTimesArray = [1,2,3,4];
let sum = 0
let times = 1
for (let i = 0; i < sumTimesArray.length; i++) {
  sum += sumTimesArray[i];
  times *= sumTimesArray[i];
};
console.log("The sum is:", sum);
console.log("The product is:", times);

//3.2
let summatory = sumTimesArray.reduce ((stash, i) => stash + i, 0);
let product = sumTimesArray.reduce ((stash, i) => stash * i, 1);
console.log("The sum is:", summatory);
console.log("The product is:", product);