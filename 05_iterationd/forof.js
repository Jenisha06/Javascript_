//for of 

const arr =[2,4,5,6,7];

for (const i of arr){
    console.log(i);
}

const greeting = "hello world";

for (const val of greeting){
    console.log(val);//utput : h e l l o  w o r  l d
}

// maps

const map = new Map()
map.set('karnatka' , "mangalore") //key and value
map.set('maharastra' , "mumbai")
map.set('westbengal' , "kolkata")

console.log(map);  /*output  : Map(3) {
  'karnatka' => 'mangalore',
  'maharastra' => 'mumbai',
  'westbengal' => 'kolkata'
} */

for (const [key , value] of map){
    console.log(key , value);
}

const myobj={
'game1' : 'brawlstars',
'game2' : 'candycrush'

}

// for (const [key , value] of myobg){
//     console.log(key , value);
// }     ///object cant iterate with for of 



    
