
// console.log() --> This is used to print something on the console.

console.log('Hello Javascript');

console.log('Welcome to world!');


// comments --> it's a piece of code that is ignored during the program execution

// single- line comment

/* this is 
multi-line comment
we can write the explanations */

// alert() function is used to diplay a message in browser in alert box. it's a browser feature. not available in node.js

//<button onclick="alert('Hello World')">Click Me</button>

//Variables : 

//let const var --> keywords in javascript.

// var --> 

var number = 10
console.log(number) //10
number = 20
console.log(number) // 20

var city = 'London'
var city = 'Paris'
console.log(city) // Paris


// let is modern way of creating variables.
let cakeName = 'Belgium Truffle'
cakeName = 'Black Forest'
// let name = 'Somya' // ERROR
// console.log(name)

const num = 10
num = 20 // error

// area of cicrle --> pi r*r

 let r = 5;
 const pi = 3.14;
console.log('area of circle is :',pi * r * r) ;

r = 6
console.log('area of circle is :',pi * r * r) ;

// Data Type  : the diff kind of values are called datatype.

// cake name --> Text
// cake price --> Number
// cake isAvailable --> true/false

// 1. string : used to store a text 
let city1 = 'London! 123' // whatever the text(char, digits, symbols, space etc..) inside the quotation marks(double/single) is called string.
console.log(city1) //London! 123//

//2. Number : used to store the neumeric value
let n = 5; // number beacuse it is not in quotation marks and also using nuemric values.
console.log(n) 
console.log(typeof n)// number

//3. Boolean : a datatype that has only two possible values (true/false)

let isAvailable = true //
isAvailable = false //
console.log(isAvailable)  // false
console.log(typeof isAvailable) //boolean

//typeof --> it's an operator that tells us the type of value.

let city2 = 'London! 123' // whatever the text(char, digits, symbols, space etc..) inside the quotation marks(double/single) is called string.
console.log(city1) // London! 123
console.log(typeof city1 ) // String

//Operators : An operator is a symbol that performs an operation on one or more values.

let cakePrice = 45; // number datatype
let quantity = 2;

console.log(typeof cakePrice);
console.log(typeof quantity);

let total = cakePrice * quantity; // * is the Arithematic multiplication opeartor. 
console.log(total); // 90

//+, - / * % > < <= >= === == = !==  != =

// =  --> assignment operator
// == --> comparison operator  (it compares values)
// === --> comparison operator  (it compares values and datatypes)

// '1' == 1 ==> true
// '1' === 1 ==> flase

// condition - making decision --> A condition allows a program to choose which instructions to execute based on whether a condition is true or false.

let isCakeAvailable = true; //boolean

if (isCakeAvailable) { //true
    console.log('Cake is available!')
}
else {
    console.log('Cake is unavailable!')
}

//Cake is available! 


if (20 > 40) { // false 
    console.log('20 is greater than 40');
 }
else {
    console.log('20 is less than 40');
};

//20 is less than 40

// Function --> reusable block of code : A function is a reusable block of code designed to perform a particular task.

// Built-in --> already provided by javascript . ex - alert()
// user-defined fuctions. --> user creates 

//function and method ?

//alert() --> function can be called directly using its name without writing an obejct before it.
//log() --> method is a function that belongs to an object and called with writing an obejct before it.

alert('hello');
console.log('Hello') // 'Hello' is an arguement

function welcomeCostumer(){

    console.log('welcome to velvet crub baker!')
    
}

// Parameters and Arguements in function

function greetCustomer(name) {
    console.log('welcome' + name )
}

// function welcomeCostumer(){

//     console.log('welcome to velvet crumb baker!') ;
//     console.log('Have a good day!');
    
// };


// welcomeCostumer();

// // Javascript has a feature called ASI (Automatic Semicolon Insertion)

function greetCustomer(name = 'Customer') { // name is a parameter. placeholder for values that a function receives.
    console.log('welcome ' + name );
}

greetCustomer('Alice'); // welcome alice
greetCustomer('John');

greetCustomer(); // welcome Cusomter 


// function greetCustomer() { // name is a parameter. placeholder for values that a function receives.
//     console.log('welcome' , name ); // syntax error
// }
// greetCustomer('Alice'); // welcome

// DOM --> Document Object Model.























































