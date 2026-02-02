//javascript is a synchronous(code one line by line) single-threaded(execution in a single thread) language  //this is default js

//execution context
//execute one line of code at a time
//console.log('hello 1');
//console.log('hello 2');
//each operation waits for the last one to complete


//blocking code  vs  non-blocking code

//blocking code
//block the flow of program until the task is completed
function waitThreeSeconds(){
    const ms =3000 + new Date().getTime();
    while(new Date().getTime() < ms ){}
}
//console.log('start waiting');
//waitThreeSeconds();
//console.log('end waiting');

//non-blocking code
//does not block the flow of program
console.log('start waiting');
setTimeout(function(){
    console.log('end waiting');
},5000);
console.log('continue execution');