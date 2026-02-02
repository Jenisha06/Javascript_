//08

let mydate = new Date();
console.log(mydate); // output : current date and time
console.log(typeof mydate); // output : object

console.log(mydate.toString()); // output : current date and time in string format output : Fri Jan 23 2026 15:11:39 GMT+0530 (India Standard Time)

console.log(mydate.toDateString()); // output : current date in string format output : Fri Jan 23 2026

console.log(mydate.toISOString()); // output : current date and time in ISO format output : 2026-01-23T09:41:39.123Z

console.log(mydate.toUTCString()); // output : current date and time in UTC format output : Fri, 23 Jan 2026 09:11:39 GMT

console.log(mydate.getFullYear()); // output : current year output : 2026
console.log(mydate.getMonth()); // output : current month (0-11) output : 0 (January)
console.log(mydate.getDate()); // output : current date (1-31) output : 23
console.log(mydate.getDay()); // output : current day (0-6) output : 5 (Friday)
console.log(mydate.getHours()); // output : current hours (0-23) output : 15
console.log(mydate.getMinutes()); // output : current minutes (0-59) output : 11
console.log(mydate.getSeconds()); // output : current seconds (0-59) output : 39
console.log(mydate.getMilliseconds()); // output : current milliseconds (0-999) output : 123
console.log(mydate.toLocaleString()); // output : current date and time in locale format output : 1/23/2026, 3:11:39 PM


let newdate  = new Date();
console.log(newdate); // output : current date and time
console.log(newdate.getFullYear()); // output : current year
console.log(newdate.getMonth()); // output : current month (0-11)
console.log(newdate.getDate()); // output : current date (1-31)
console.log(newdate.getDay()); // output : current day (0-6)