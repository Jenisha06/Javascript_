const myObject ={
    js : 'javascript',
    cpp : 'c++',
    py : 'python'

}

//for in can be used for object wheares for of cant

for (const key in myObject){
    
    
 console.log(key); // js cpp py
console.log(myObject[key]); //javascipt , c++ , phtyon
    
    
}

for (const key in myObject){
   
    console.log( `${key} is shortcut for ${myObject[key]}`)
}

//in array
const language =["js" , "cs" , "c++"];

for (const key in language){
 
   console.log(language[key]);
    
}

