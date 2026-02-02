//03
const userName = "jen"; // considered true

if(userName) {
    console.log("got the user");
}
else {
    console.log("no user");
}

//iff
const user ="" //considered false

if(user){
    console.log("found user");
}
else{
    console.log("no user");
}

/* truthy value : truth , 1, "0" 'false' " " //because space is there  [] , {} , function(){}//even though empty function still truth
falsey values : false , 0 , -0 , BifInt  , 0n , "" , null , undefined ,Nan */

const obj={}

if(Object.keys(obj).length===0){
    console.log("object is empty");
}

// false == 0 output : true 
// false == "" output : true 

//nullish coalescing operator (??) : null undesfined

let val1;
val1 = 5 ?? 10;
console.log(val1) //5

val1 = null ?? 10;
console.log(val1); //10

val1 = undefined ?? 15
console.log(val1) //15

val1 = null ?? 10 ?? 30 
console.log(val1) //10 //first value obviously


//ternary operator

// condition ? true : false

const iceTeaPrice = 100;
iceTeaPrice>=90? console.log("expensive") : console.log("cheap")