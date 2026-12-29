
//Loops in JS are used to execute a block of code repeatedly until a specified condition is met. There are several types of loops in JavaScript, including:
/*Used for:
1. repeating test cases for multiple data sets
2. data driven testing
3. iteration of API tests


//Types:
//for loop
//while loop
//do...while loop   
//for...of loop
//for...each loop

//1. for loop Example
/*for multiple user verification,navigating to multiple data
let playwright = ['Assra', 'is', 'learning', 'JS', 'basics'];
for (let i = 0; i < playwright.length; i++) {
    console.log(playwright[i]);
}*/


//2. for...of loop Example (for better readability and simplicity)
/*used for UI element validation, for iterating over iterable objects like arrays, strings, maps, sets, etc.
let playwright = ['Assra', 'is', 'learning', 'JS', 'basics'];
for (let name of playwright) {
    console.log(name);
}*/

//3. while loop Example
//used for executing a block of code repeatedly as long as a specified condition is true.
/*used for retrying a failed API request until it succeeds or reaches a maximum number of attempts.
let retry = 0;
while (retry < 3) {
    console.log(`Retry attempt..... ${retry + 1}`);
    retry++;
}*/

//4. do...while loop Example
//used for executing a block of code at least once, and then repeatedly executing it as long as a specified condition is true.
/*used for prompting the user to enter valid input until they provide it.
mostly used to hit first API retrial and then check for the response status code, if it fails then retry again until it succeeds or reaches a maximum number of attempts.
let retry = 0; // let retry =10(aik dafa to chaly ga hi chaly ga q k condition fulfil ni ho gi)
do{
    console.log(retry );
    retry++;    
}while(retry<3); */

//5. for...each loop Example
//used for iterating over the elements of an array and executing a block of code for each element.
let users = ['Assra', 'is', 'learning', 'JS', 'basics'];
users.forEach(el => {console.log(el) })