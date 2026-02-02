//01

//for
let n =9;
for(let i=0 ; i<n ; i++)
{
 console.log(`i:${i}`);
}


//break and continue 
for(let i=0 ; i<10 ; i++)
{
    if(i%2==0){
        console.log(`${i} is even `);
    }
    if(i==9){
        break;
    }
    else{
        continue;
    }
}