/*Arrays Basic Information
1. INtroduction to Arrays
2. Array Declaration and Initialization 
3. Accessing Array Elements
4. Modifying/updating Array Elements
5. Array Properties
6. Array Methods/Functions
*/

/*1. Introduction to Arrays
An array is a data structure that can hold multiple values of the same type in a single variable. 
It is an ordered collection of elements, where each element can be accessed using its index (position) in the array.
Arrays are commonly used to store and manipulate collections of data in programming languages like JavaScript.
Usage of arrays in QA automation:
Arrays are used to store and manipulate collections of data:
 - test data
 - API responses 
 - UI elements. 
They can be used to iterate over multiple values, perform operations on each element, and validate the expected results against the actual results.*/

//2. Array Declaration and Initialization 
// Standard way:
let array =[]; //blank array
let array1 = ['assra', 'is', 'a', 'QA', 'automation', 'engineer'];
let mixed = ['assra', 1, true, null, undefined, {name: 'assra'}, [1, 2, 3]]; //mixed array(only possible in JS not in JAVA)

//Constructor way/Advanced way: -Interview question
let arr = new Array(3); //empty slot ki 3 size wali array create kry ga
let arr1 = new Array('assra', 'is', 'a', 1, true, 'QA', 'automation', 'engineer'); //array with values in it

//Sparce array - Interview question
// to print the size of an array we use a parameter called length
let arr2 = new Array(3);    
console.log(arr2.length); //3
console.log(arr2[0]); //undefined
console.log(arr2[1]); //undefined
console.log(arr2[2]); //undefined

