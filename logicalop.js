/*Logical Operators:
3 Types:
1. AND (&&)
2. OR (||)
3. NOT (!)*/

/*Example: &&
let isuserloggedin = true;
let isuserauthorized = true;

if (isuserloggedin && isuserauthorized) {
    console.log("User is logged in and authorized");
}
else
{
    console.log("User is not logged in or not authorized");
}*/

/*Example: ||
let isuserloggedin = true;
let isuserauthorized = false;

if (isuserloggedin || isuserauthorized) {
    console.log("User is logged in or authorized");
}
else
{
    console.log("User is not logged in and not authorized");
}*/

/*Example: !
let isuserloggedin = true;
let isuserauthorized = true;

if (!isuserauthorized) {
    console.log("User is not authorized");
}
else
{
    console.log("User is authorized");
}*/

//Advanced QA Automation Example:
let role = 'Admin';

let isActive = true;

if((role==='Admin'|| role==='Manager') && isActive){
    console.log("User is authorized to access the application");
}
else
{
    console.log("User is not authorized to access the application");
}