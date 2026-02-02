//01



function greet(){
console.log("Hello, welcome to JavaScript functions!");
}  //function definition

greet(); //function call

function add(a , b){
    return a+b;
}

const sum = add(5,15); //storing return value in a variable
console.log(sum); //output : 20

function multiple ( x ,y) {
 return x * y;
}

console.log(multiple(4,5)); // output : 20

//if
function multiple2(x, y){
    return x * y ;
}

console.log(multiple2()); // output : NaN because x and y are undefined

function loginuser(username){
    if(!username){   // equvalentt to if(username === undefined || username === null || username === "")
        console.log("please provide a username");
        return;
    }
    console.log(`welcome back , ${username}`);
}
loginuser(); // output : please provide a username
loginuser("jenisha_07"); // output : welcome back , jenisha_07


//default parameters
function func(username = "guest"){
    console.log(`hello , ${username}`);
}
func(); // output : hello , guest
func("jenisha_07"); // output : hello , jenisha_07

