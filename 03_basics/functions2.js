//02

function calculateCartPrize( num1){
return num1
}
console.log(calculateCartPrize(100));//100
console.log(calculateCartPrize(250 , 400 , 600 ));
//250 only first argument is considered

function cartpriseDetails( ...num1){  // rest operator not spread operator thats different looks same
    return num1
}
console.log(cartpriseDetails(100 , 200 , 300 , 400 ));//[100,200,300,400] all arguments are considered as array


function price(num1 , ...num2){
    return num1 , num2;
}
console.log(price(500 , 600 , 700 , 800 ));//500 only first argument is considered as rest operator collects remaining arguments into an array      num2 = [ 600, 700, 800 ]  num1 = 500


const user ={
    username : "jenisha_07",
    password : "********",
    email : "123hf"
}

function handleOBject(anyobject){
    console.log(`username is ${anyobject.username} and email is ${anyobject.email}`);
}

handleOBject(user); // output : username is jenisha_07 and email is 123hf


const product =[100 , 200 , 300 , 400 , 500];
function sumofProducts(getArray){
    return getArray[0];

}
console.log( sumofProducts(product)); // output : 100


