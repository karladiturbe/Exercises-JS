//Exercise 4

//4.1
let student1Courses = ["Math","English", "Programming"];
let student2Courses = ["Geography", "Spanish", "Programming"];
for (let a = 0; a < student1Courses.length; a++){
  for (let b = 0; b < student2Courses.length; b++){
  if (student1Courses[a] === student2Courses[b]){
    console.log("Common Curses:", student1Courses[a]);
  }  
  }
};

//4.2
for (let a = 0; a < student1Courses.length; a++){
  if (student2Courses.includes(student1Courses[a])){
   console.log("Common Curses:", student1Courses[a]); 
  }
};

//4.3
let commonCurses = student1Courses.filter(course => 
  student2Courses.includes(course)
);
console.log("Common Curses:", commonCurses);