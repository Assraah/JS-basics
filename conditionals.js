//helps in decision making in the code based on certain conditions. It allows us to execute different blocks of code based on whether a condition is true or false.
//Types:
//if statement
//if....else statement
//if....else if....else statement
//switch statement  

//conditional is for decision making, assertion and error handling

//For checking API Response status code, we can use if...else if...else statement or switch statement to handle different scenarios based on the status code returned by the API.
/*1. If statement Example
let isloginsuccessful = true;
if (isloginsuccessful) {
    console.log("Login successful");
}
*/
/*2. If...else statement Example
let isloginsuccessful = true;
if (isloginsuccessful) {
    console.log("Login successful");
}
else {
    console.log("Login failed");
}*/

/*3. If...else if...else statement Example
let statuscode =200;
//in js for comparison we use == or === for equality check and != or !== for inequality check
if (statuscode === 200) {
    console.log("Request successful");
}
else if (statuscode === 404) {
    console.log("Request failed - Page not found");
}
else {
    console.log("Request failed - Unknown error");
}*/

//4. Switch statement Example
let statuscode = 500;
switch (statuscode) {
    case 200:
        console.log("Request successful");
        break;
    case 404:
        console.log("Request failed - Page not found");
        break;
    default:
        console.log("Request failed - Unknown error");
}