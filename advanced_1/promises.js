//promises

const promiseOne = new Promise(function (resolve , reject){
    //do asynch task
    //DB calls ,cryrography , network
    setTimeout(function(){
console.log('Async task is complete')
resolve(); //call resolve when task is complete
    },1000)
})

//consume
promiseOne.then(function(){ //then is called when promise is resolved
    console.log('promise consumed')
})



//when promise isnt stored in a variable then is called directly
new Promise(function(resolve , reject){
    setTimeout(function(){
        console.log('Async task 2')
        resolve();
    },5000)
}).then(function(){
    console.log('promise 2 consumed')

})


//resolve with value
const promiseThree = new Promise(function (resolve , reject){
   
    setTimeout(function(){
resolve({userName : "chai" , email:"chai@gmail.com" })

    },1000)
})

promiseThree.then(function(user){
    console.log(user);
})


//
const promiseFour = new Promise(function(resolve , reject){
    setTimeout(function(){
let error = true;
if(!error)
{
    resolve({id:1 , userName:"chai"})
}
else{
    reject('Error : something went wrong')
}
    },7000)
})
promiseFour.then(function(user){
    console.log(user)
}).catch(function(error){
    console.log(error)
})



//chaining - multiple then
const promiseFive = new Promise(function(resolve , reject){
    setTimeout(function(){
        resolve(5);
    },2000)
})
promiseFive.then(function(number){
    console.log(number);
    return number * 2;

}).then(function(number){
    console.log(number);
    return number * 3;
}).catch(function(error){
    console.log(error);
})

//finally //default called

const promiseSix = new Promise(function(resolve , reject){
    setTimeout(function(){
        resolve();
    },3000)
}).finally(function(){
    console.log('promise six is settled') //called when promise is settled (resolved or rejected)
})



//async await
const promiseSeven = new Promise(function(resolve , reject){
    setTimeout(function(){
        let error = true;
if(!error){
    resolve({msg:"success", code:"200"});
}
else{
    reject({msg:"failure", code:"500"});
}
    },9000)
})
async function consumePromiseSeven(){
   try {
    const response = await promiseSeven;
    console.log(response);
   }
    catch(error){
    console.log(error);
    }
}


