//04

const user ={
    fullname : "jen",
    price : 999,
    welcomeMessage : function(){
        console.log(`${this.username} , welcome to webiste `);
        console.log(this); //output will be the current context likw ;{fullname : 'jen' , price : 999...}
    }
}
user.welcomeMessage(); //output: jen welcome to website

user.username = "john";

user.welcomeMessage(); //output : sam 
console.log(this); //output will be the cureent context so {fullname : 'john' ....} so the updated value


// function  chai(){
//     let name ="jen";
//     console.log(this);  // huge output will come 
//     console.log(this.name); //output - undefined ,,, cant use this in function but can use in objects
// }
// chai();

//arrow function


const chai = () =>{
    let name ="jen"; 
//     console.log(this);  // output : {}
//     console.log(this.name); output : undefined
}


// const addTwo = (num1 , num2 )=>{
//     return num1 + num2 ;
// }

// console.log(addTwo(3,4));


// const addTwo = (num1 , num2 )=>( num1 + num2 )  // implicite retunr (without written return)
// console.log(addTwo(3,4));


const addTwo = (num1 , num2 )=> ({username : "jen"})  // returning object // but inside the () parenthesis otherwise undefined
console.log(addTwo(3,4));