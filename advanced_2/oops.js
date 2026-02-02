// const user ={
//     userName : "chai" ,
//     email:"chai@gmail.com",
//     loginCount : 5,
//     facebookSignedIn : true,
// getuserDetails : function(){
//     console.log(`User name is ${this.userName} and email is ${this.email}`);
//     console.log(this) // user object
// }
    
  
// }
// console.log(user);
// console.log(user.userName);
// //console.log(this) // {}
// console.log(user.getuserDetails());


function User(useraname , email , isloggedIn){
    this.useraname = useraname;
    this.email = email;
    this.isloggedIn = isloggedIn;
    this.greeting= function(){
        console.log(`Hello ${this.useraname} `);
    }
return this;
}
const user1 = new User("chai" , "chai@gmail.com" , true)  //use new keyword
console.log(user1);

const user2 = new User("ram" , "ram@gmail.com" , false)
console.log(user2);
//wen new is used an empty object is gnerated and this points to that object
console.log(user1.greeting());