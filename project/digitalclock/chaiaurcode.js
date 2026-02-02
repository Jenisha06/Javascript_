const time =document.querySelector('#clock');
let date = new Date();
console.log(date.toLocaleTimeString());
//i want run it everything so time should be updated.
setInterval(function(){
  let date = new Date();
clock.innerHTML = date.toLocaleTimeString();
} , 1000);