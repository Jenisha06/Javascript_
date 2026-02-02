const codeing =["js" , "ruby" , "c++"];

codeing.forEach( function (item)  // no function name for this
{
console.log(item); // js ruby c++
})

//arrow

codeing.forEach( (item)=>
{
console.log(item); // js ruby c++
})

codeing.forEach( (item , index , arr)=>{
    console.log(item , index , arr); // output : js 0 [ 'js', 'ruby', 'c++' ] ruby 1 [ 'js', 'ruby', 'c++' ] c++ 2 [ 'js', 'ruby', 'c++' ]
}

)


const mycoding =[
    {
        language : "javascript",
        langaugefile : "js"
    },
      {
        language : "java",
        langaugefile : "java"
    },
      {
        language : "phyton",
        langaugefile : "py"
    },

] // object inside array

mycoding.forEach( (item)=>
{
console.log(item); //{ language: 'javascript', langaugefile: 'js' } { language: 'java', langaugefile: 'java' } { language: 'phyton', langaugefile: 'py' }
console.log(item.language);//javascript java phyton
})