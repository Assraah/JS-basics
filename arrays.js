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
/*let arr2 = new Array(3);    
console.log(arr2.length); //3
console.log(arr2[0]); //undefined
console.log(arr2[1]); //undefined
console.log(arr2[2]); //undefined

//Accessing data elements in an array
let arr3 = ['assra', 'is', 'a', 'QA', 'automation', 'engineer'];
console.log(arr3[4]); //automation

/*From QA Perspective:
let response = ['Success', 300];
if(response[1]===200){
    console.log("Test Passed");
}
else
{
    console.log("Test Failed");
}*/

/*Updating the array elements
let response1 =[1, 2, 3];
response1[1]='Assra';
console.log(response1); //Assra

//Properties of an array
//1. length property - returns the number of elements in an array
let arr4 = ['assra', 'is', 'a', 'QA', 'automation', 'engineer'];
console.log(arr4.length); //6

/*In QA Automation to find the number of records
and to verify that the output(actual value) = expected value(input)
*/

/*Basic array functions:
1.push() To add elements at the end
2.pop() To delete at the end
3.unshift() Add at start
4.shift() Delete at start
*/
//push()
let response =[1, 2, 3];
response.push('Assra');
console.log(response); 

//pop()
let response1 =[1, 2, 3];
response.pop();
console.log(response1);

//unshift()
let response2 =[1, 2, 3];
response2.unshift(12);
console.log(response2);
//shift()
let response3 =[1, 2, 3];
response3.unshift();
console.log(response3);