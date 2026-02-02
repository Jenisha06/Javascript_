//05
console.log(4>2); // output : true
console.log(2>4); // output : false
console.log("2" >1); // output : true (string "2" is converted to number 2)
console.log(null >= 0); // output : true (null is converted to 0
console.log(null > 0); // output : false
console.log(null == 0); // output : false (null is equal to undefined only)
console.log(undefined < 0); // output : false


console.log("2"=== 2); // output : false (strict equality operator , no type conversion)
console.log("2"== 2); // output : true (loose equality operator , type conversion is done)

