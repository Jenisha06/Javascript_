const coding =["java" , "c++" , "ruby"];

const values = coding.forEach((item)=>{
    console.log(item); //java c++ ruby 
    return item; //cant retunr anything  so undefined
}

)
console.log(values); // undefined because cant return 


const mynums = [1 ,2 ,3 ,4 ,5,6,7, 8, 9,  10];
const newNums = mynums.filter((num) => num>4)
console.log(newNums); /// here atleast we can retunr but give a condition  // [ 5, 6, 7, 8, 9, 10 ]

