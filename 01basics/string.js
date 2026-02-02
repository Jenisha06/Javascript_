//06
const name = "hello"
const leetcodeproblem = 100;
console.log(name + " " + leetcodeproblem + " problems to solve");  //not a good practice

console.log(`${name}${leetcodeproblem}problems to solve`);  // good practice using template literals(``)

const courseName = new String("javascript"); // creating string using String constructor
console.log(courseName); // output : [String: 'javascript'] 
console.log(courseName[0]); // output : j
console.log(courseName.length); // output : 10
console.log(courseName.toUpperCase()); // output : JAVASCRIPT
console.log(courseName.toLowerCase()); // output : javascript
console.log(courseName.includes("script")); // output : true
console.log(courseName.includes("java")); // output : true
console.log(courseName.split("")); // output : [ 'j', 'a', 'v', 'a', 's', 'c', 'r', 'i', 'p', 't' ]
console.log(courseName.split("a")); // output : [ 'j', 'v', 's', 'cript' ]
console.log(courseName.replace("java", "Java")); // output : JavaScript
console.log(courseName.charAt(4)); // output : s
console.log(courseName.indexOf("s")); // output : 4
console.log(courseName.indexOf("z")); // output : -1 (not found)
console.log(courseName.substring(0,4)); // output : java
console.log(courseName.substring(4)); // output : script
console.log(courseName.slice(0,4)); // output : java
console.log(courseName.concat(" course")); // output : javascript course

//original string is not changed
console.log(courseName); // output : javascript

const message = "  Hello World  ";
console.log(message.trim()); // output : "Hello World"
console.log(message.trimStart()); // output : "Hello World  "
console.log(message.trimEnd()); // output : "  Hello World"
console.log(message.length); // output : 15
console.log(message.trim().length); // output : 11
console.log(message.replace("Hello" , "hi")); // output : "  hi World  "
