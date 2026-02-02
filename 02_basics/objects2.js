//04

const { use } = require("react");

const instagram = new Object();  // sigleton object creation
const instagram1= {} //non singleton object creation

instagram.id=1234;
instagram.name="jenisha_07";
instagram.posts=3;
instagram.followers=500;

console.log(instagram); // output : {id: 1234, name: "jenisha_07", posts: 3, followers: 500}

const regularUser ={
    email: "jen06dsouza@gmail.com",
    fullname :             //objet nested inside another object
    {
        firstName : "jenisha",
        lastName : "dsouza"

    },
    isLoggedIn : false,
    age : 20,
}

console.log(regularUser.fullname.firstName); // output : jenisha
console.log(regularUser["fullname"]["lastName"]); // output : dsouza


const obj1 = {
    key1 : "value1",
    key2 : "value2",
}
const obj2 = {
    key3 : "value3",
    key4 : "value4",
}

const obj3 ={obj1 , obj2} //nested objects//object inside another object
console.log(obj3); // output : {obj1: {…}, obj2: {…}}

const obj4 = Object.assign(obj1 , obj2) //merging two objects
console.log(obj4); // output : {key1: "value1", key2: "value2", key3: "value3", key4: "value4"}


 obj4 = Object.assign({} , obj1 , obj2) //merging two objects into a new object
console.log(obj4); // output : {key1: "value1", key2: "value2", key3: "value3", key4: "value4"}
//in the documentory {} is given as first argument to create a new object instead of modifying the first object passed


const userInfo = {
    username : "jenisha_07",
    password : "********",
    email : "jen@gmail.com"


}
console.log(Object.keys(userInfo)); // output : (3) ["username", "password", "email"] array of keys of the object // remember output is an array
console.log(Object.values(userInfo)); // output : (3) ["jenisha_07", "********", "jen@gmail.com"] array of values of the object // remember output is an array

console.log(Object.entries(userInfo)); // output : (3) [Array(2), Array(2), Array(2)] array of key value pairs // remember output is an array of arrays

console.log(userInfo.hasOwnProperty("username")); // output : true checking if key is present in object or not
console.log(userInfo.hasOwnProperty("fullname")); // output : false checking if key is present in object or not



