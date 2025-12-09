//Exercise 5
let people = ["Renné", "Sabrina", "Ashnikko", "Gigi", "Marie"];
console.log(people.join(", "));
people.splice(1,1);
people.splice(2,1);
people.splice(1,1);
people.unshift("Ashnikko");
people.push("Karla");
for (let i=0; i<people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Renné") break;
};
console.log(people.indexOf("Renné"));
console.log(people);