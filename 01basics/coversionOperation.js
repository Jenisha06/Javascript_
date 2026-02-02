//04
 let score = "100";
 console.log(typeof score); // output : string
 
let valueInNumber = Number(score); // convert string to number

 console.log(typeof valueInNumber); // output : number


 //ifff
 let score2 = "100abc";
    console.log(typeof score2); // output : string
    let valueInNumber2 = Number(score2); // convert string to number // but it isnt a number
    console.log(valueInNumber2); // output : NaN (not a number)

    //iff
    let score3 = null;
    console.log(typeof score3); // output : object
    let valueInNumber3 = Number(score3); // convert null to number
    console.log(valueInNumber3); // output : 0

    //undefined
    let score4 = undefined;
    console.log(typeof score4); // output : undefined
    let valueInNumber4 = Number(score4); // convert undefined to number
    console.log(valueInNumber4); // output : NaN

    //1 => true , 0 => false ""=> false "jenisha"=> true 

    let isLoggedIn = 1;
    console.log(typeof isLoggedIn); // output : number
    let booleanIsLoggedIn = Boolean(isLoggedIn); // convert number to boolean
    console.log(booleanIsLoggedIn); // output : true
    console.log(typeof booleanIsLoggedIn); // output : boolean

    // =========operations==========

    let value = 3;
    let negValue = -value; // unary negation operator
    console.log(negValue); // output : -3

    console.log(2+2); // output : 4
    console.log("2"+"2"); // output : 22 (string concatenation)
    console.log("hello"+" world"); // output : hello world
    console.log(2+"2"); // output : 22 (number + string => string concatenation)
    console.log(2+ Number("2")); // output : 4
    console.log("2" + 2 + 2); // output : 222 (left to right evaluation)
    console.log(2 + 2 + "2"); // output : 42 (left to right evaluation)


    let count = 10;
    count++;
    console.log(count); // output : 11
    count--;
    console.log(count); // output : 10
    ++count;
    console.log(count); // output : 11
    --count;
    console.log(count); // output : 10
