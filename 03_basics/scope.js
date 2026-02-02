//03

let a = 10;  // global scope
const b = 20;  // global scope
var c = 30; // global scope

//but....

function testScope()
{
    let a = 40; // local scope
    const b =40; // local scope
var c = 50; // local scope
}  // scope of a , b is limited to this function only

function  one() {
    const name = "jenisha"; // local scope
    function two(){
        const website ="youtube";
        console.log(username);
    }
 // console.log(website);   not accessible 
    two();
}
one();


if(true)
{
    const username = "jenisha";
    if(username == "jenisha"){
        const webiste = "youtube";
        console.log(username + webiste);
    }
  //console.log(webiste);
}
//console.log(username);

//____________________________interesting___________________________________

function addone(value)
{
    return value + 1;
}
addone(2);
const addtwo = function(num){
    return num+2;
}    // storing the return value in the variable
addtwo(5);


// *
addone(2);
function addo(value)
{
    return value + 1;
}
//decalration was doe before but still no error u will get the output while console.log


addtwo(5);
const addt = function(num){
    return num+2;
}   
//here error will appear 
