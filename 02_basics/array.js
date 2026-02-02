//01

const arr = [0,1,2,3,4,5];
console.log(arr); // output : [0,1,2,3,4,5]
console.log(arr[0]); // output : 0
console.log(arr.length); // output : 6

arr.push(8);
console.log(arr); // output : [0,1,2,3,4,5,8]

arr.pop();
console.log(arr); // output : [0,1,2,3,4,5]

arr.concat([6,7]);
console.log(arr); // output : [0,1,2,3,4,5] (original array is not changed)
console.log(arr.concat([6,7])); // output : [0,1,2,3,4,5,6,7]

console.log(arr.unshift(-1)); // output : 7 (new length of array)
console.log(arr); // output : [-1,0,1,2,3,4,5]
console.log(arr.shift()); // output : -1 (removed element)
console.log(arr); // output : [0,1,2,3,4,5]
console.log(arr.indexOf(3)); // output : 3 (index of element 3)
console.log(arr.indexOf(10)); // output : -1 (element not found)

console.log(arr.includes(5)); // output : true
console.log(arr.includes(10)); // output : false

const newArr = arr.join()
console.log(newArr); // output : "0,1,2,3,4,5" (array elements joined as string)
console.log(typeof newArr); // output : string  (join returns a string)

//slice and splice

console.log(arr.slice(2)); // output : [2,3,4,5] (original array is not changed
console.log(arr.slice(1,4)); // output : [1,2,3] (original array is not changed
console.log(arr); // output : [0,1,2,3,4,5]
console.log(arr.splice(2,2)); // output : [2,3] (removed elements)
console.log(arr); // output : [0,1,4,5] (original array is changed)