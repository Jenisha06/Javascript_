//if

// if(false) 
// {

// }// not excuted
// if(true){ 

// }// executed

const isUserLoggedIn = true;
if(isUserLoggedIn){
    console.log("logged in ");
}

//if else

    const age = 18
    if(age>=18){
        console.log("eligible for voting");
    }
else{
    console.log("not eligible");
}


//shorthand notation
const balance=3;
if(balance >500) console.log("yay"); 

//nesting 
const cash = 1000;
if(cash<500){
    console.log("less than 500");
}
else if(cash<800){
    console.log("lesss than 800");
}
else if (cash==1000){
    console.log("you have 1000");
}
else{
    console.log("btn 900 and 999");
}


const userLoggedIn = true;
let debit = false;
 if (userLoggedIn && debit){
    console.log("allow to shop");
 }
 

 