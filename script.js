// Difference between let, var , const

// Q.1 Sum of two integer 
let a =10;
let b= 20;
console.log(a+b);

// Q.2 Relation between integer and string 
// String + string =  string (concatination )
let s1 = "hello"
let s2 = "Javascript"
console.log(s1+s2);
console.log(typeof(s1+s2));


// String + int = string (concatination)
let s = "Hello"
let t  = 2026
console.log(s+t);

// int + int  = arithmatic
let d = 21;
let e = 22;
console.log(d+e);


// Practice
let f = 25;
let g = 30;
console.log("The sum of " + a +" and " + b+" is "+(a +b));
console.log((a+b) + " is the sum of " +a+ "and" +b);

console.log(`1`+1)
console.log(`1`-1)
console.log(`1`*1)
console.log(`1`%1)


// Node.js = phone
// Keyboard input = calling
// prompt-sync = SIM card

 let prompt = require(`prompt-sync`)()

 let age = prompt("Enter your age")

  console.log("age=" +age);
 console.log(`Age ${age}`);

 let old = require(`prompt-sync`)()

 let o = Number(prompt("Enter your age"))

 console.log(typeof("Age"+o));
 console.log(typeof(`Age ${o}`));



//  Swap the value

let cont1 = 100;
let cont2 = 52;

let temp = cont1;
cont1 = cont2;
cont2 = temp;

console.log(cont1);
console.log(cont2);


// Easy way swap

let p = 12;
let q = 52;

console.log(p,q);

[p,q] = [q,p]

console.log(p,q);


//  Sum of an element 

let digit = 10;

digit = 10 + digit;

console.log(digit);


// Task 

function calculateCompoundInterest(P, r, t, n) {
    // Write your logic here
       let A = P * Math.pow((1 + r / n), (n * t));
   
let ci = A-P;
return ci.toFixed(2);
    
}
module.exports = { calculateCompoundInterest };