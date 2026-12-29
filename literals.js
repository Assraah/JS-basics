/**
 * 1. String
 * 2. number
 * 3. boolean
 * 4. object
 * 5. array
 * 6. Regexp
 * 7. UNdefined and null
 */

// JS is loosely typed language, so we don't need to declare the type of variable explicitly.
//string
let str = 'Hello' //single quote
let str2 = "World" //double quote
let str3 = `${str}, ${str2}!` //backtick, template literal
console.log(str3) //Hello, World!

// number
let num = 42 //integer
let num2 = 3.14 //float
console.log(num + num2) //45.14

// boolean
let isTrue = true
let isFalse = false
console.log(isTrue && isFalse) //false
console.log(isTrue || isFalse) //true
console.log(!isTrue) //false

//null and undefined
let nullValue = null;
let undefinedValue;
console.log(typeof nullValue); // "object"(represents intentional absence of any object value)
console.log(typeof undefinedValue); // "undefined"(variable that has been declared but has not yet been assigned a value)