//02

const heroes = ["spiderman" , "thor" , "superwomen" , "ironman"]
const disney_princess =["elsa" , "moana" , "cinderella" , "belle"]

//heroes.push(disney_princess);
//console.log(heroes);//['spiderman','thor','superwomen','ironman', [ 'elsa', 'moana', 'cinderella', 'belle' ]] one array inside another array

heroes.concat(disney_princess);
//console.log(heroes);//['spiderman','thor','superwomen','ironman'] original array is not changed
const all_heroes = heroes.concat(disney_princess);
//console.log(all_heroes);//['spiderman','thor','superwomen','ironman','elsa', 'moana', 'cinderella', 'belle'] new array with both arrays combined

const movie =[...all_heroes,...disney_princess] //spread operator
console.log(movie);//['spiderman','thor','superwomen','ironman','elsa', 'moana', 'cinderella', 'belle','elsa' , 'moana' , 'cinderella' , 'belle'] new array with both arrays combined using spread operator

const array1=[1,2,3,[5,6,7],8];
const array2 = array1.flat(1);
console.log(array2);//[1,2,3,5,6,7,8] flattened array removing one level of nested array

console.log(Array.isArray(array1));//true checking if variable is array or not

console.log(Array.from("hello"));//['h','e','l','l','o'] creating array from string

let score1=100;
let score2=200;
let score3=300;
const scores = Array.of(score1,score2,score3);
console.log(scores);//[100,200,300] creating array from list of arguments   