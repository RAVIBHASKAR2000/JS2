// console.log("heheh");



// let a =10;
// let r= "ravi";
// console.table([a,r]);


// "use strict"; treat all JS code as newer version   ,  it already there no need to put


// alert( 3+3);   // it will work in browser


// ECMAScript   // standards for JS


// Data types

// number => 2 ^53

//BigInt

//Boolean

//null  type // representation for empty 

// undefined    // value not assigned or defined


// Symbol  => used to find uniqueness




// object

// let a = {};

// console.log(typeof(a));

// conversion and type casting



let score = "32";


let a = Number(score);


console.log(typeof a);   // number


console.log(a) // 32


let b = "233ssss";


let b1 = Number(b);

console.log(b1); //NaN

let b2 = Number(null);


console.log(b2);


console.log(2**4); // power   16 answer


console.log("2"> 10);


/*

primitive  call by value

Number 
String
Boolean
null
undefined
Symbol -> to make something unique
BigInt





non primitive  call by refrence

Array

Objects

functions





*/


/*


stack - > Primitives values stored


Heap -> Non primitives;



*/





/*


Back ticks  `   `


string interpolation


console.log(`Hellow my name is  ${name} and my repos cpunt is ${count}`);

*/



const gameName = new String('ravii');


console.log(gameName[0]);


console.log( gameName.length);


console.log( gameName.toUpperCase());

console.log(gameName.__proto__);


console.log(gameName.charAt(2));



console.log(gameName.indexOf('i'));


const ravi1 = new String('ravi-bhasksks');


const newS1= ravi1.substring(0,2);

console.log(newS1);



const news2= ravi1.slice(2,4);

console.log(news2);


const form2= new String( '   hiediedie       ')

console.log( form2.trim());


const url = "https://ravi.com//ravi%20bhaskat";

console.log(url.replace('%20', ''));

console.log(url.includes('ravi'));


const arr1 = ravi1.split('-');

console.log(arr1);

//  Number.MAX_VALUE;

// Number.MIN_VALUE;

/*


Math.PI 
*/

// Math.pow()
// Math.abs()

// Math.sqrt()
// Math.min()
console.log( Math.max(2,4,5));
console.log( Math.random());  // values - > 0 - 1;  eg 0.9788


console.log(Math.floor(Math.random() *10) +1);

