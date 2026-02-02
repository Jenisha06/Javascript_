//03

//object literals
const user = {
    name : jenisha,
    age :20,
    cgpa: 9.4,
    isGraduated : false,
    birthday : Date('2006-01-11')
}
console.log(user); // output : {name: "jenisha", age: 20, cgpa: 9.4, isGraduated: false}

console.log(user.name); // output : jenisha
console.log(user["name"]); // output : jenisha

user.age = 21; //updating age
console.log(user.age); // output : 21
console.log(user["age"]); // output : 21

//freezing the object to prevent further modifications
Object.freeze(user);
user.age = 22; //this will not update age as object is frozen
console.log(user.age); // output : 21

user.greeting = function(){
    console.log(`hello my nameis ${this.name}`)
    }
  console.log(user.greeting()); // output : hello my nameis jenisha
  console.log(user.greeting); // output : function definition // only refernce will be givne as output;

  

    