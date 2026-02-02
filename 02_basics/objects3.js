const course ={
    courseName: "JavaScript Basics",
    duration: "3 months",
    level: "Beginner",
    instrctor: "chai aur code"
}

console.log(course.courseName); // output : JavaScript Basics
console.log(course.duration); // output : 3 months
console.log(course.level); // output : Beginner

//to make the code clean
//destructuring assignment
const {courseName , duration , level , instrctor} = course;

console.log(courseName); // output : JavaScript Basics
console.log(duration); // output : 3 months
console.log(level); // output : Beginner
console.log(instrctor); // output : chai aur code

// {
//     name : "jenisha",
//     age : 20,
//     cgpa: 9.4,
//     isGraduated : false,
//     birthday : Date('2006-01-11')
    
// } --- -json---

