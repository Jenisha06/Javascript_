//05

//iffe - immediately invoked function expressios

// function chai()
// {
//     console.log(`db connected`);
// }
// chai();

//by iffe // named iffe
(function chai()
{
    console.log(`db connected`);
}
)() ;/*Why IIFE is Used in JavaScript
Avoid Global Scope Pollution

JavaScript variables declared in the global scope can easily clash with others.

IIFE ensures variables are scoped locally inside the function, preventing accidental overwrites.*/


//simple or unnamed iffe
((name) => {
    console.log(`hey its ${name}`);
})('jenisha')  // the syntax shorter and more modern.

