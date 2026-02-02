//02
//how const var let  is declared
const accountId = 123; // cannot change the value 
let accountEmail = "jen06dsouza@gmail.com";
var accountPassword = "12345";

//accountId = 456; cannot do this
 console.log(accountId);

accountEmail = "jenisha06dsouza@gmail.com"; // can change value 
console.log(accountEmail);

accountPassword = "67890"; // can change value
console.log(accountPassword);

// console.table( accountEmail , accountPassword)  instaed of console.log we can use console.table to show in table format

accountCity = "Mumbai"; // global variable  // not recommended but possibile to decalre without var let or const
console.log(accountCity);

console.table( accountId , accountEmail , accountPassword , accountCity);