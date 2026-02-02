function func(n){
return n *8;
}
func.power = 8;
console.log(func.power);
//function is also an object
console.log(func.prototype); 

//new 
function Person(name , age){
    this.name = name;
    this.age = age; //this points to the new object created //whichever calls it // if this is not used it will return undefined
    return this;

}
const person1 = new Person("chai" , 24);
console.log(person1);
const person2 = new Person("ram" , 30);
console.log(person2);




