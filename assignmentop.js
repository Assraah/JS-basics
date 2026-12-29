/*Assignment Operators:
1. = (Assignment)
2. += (Addition Assignment)
3. -= (Subtraction Assignment)
4. *= (Multiplication Assignment)
5. /= (Division Assignment)
6. %= (Modulus Assignment)*/

//mostly used in loops for incrementing or decrementing the value of a variable, especially in for loops and while loops.
/*Example: +=
let retrycount = 0;
retrycount = retrycount + 1;
//retrycount ++; //incrementing the value of retrycount by 1
console.log('The retry count is: ' + retrycount); //0
retrycount += 1; //incrementing the value of retrycount by 1
console.log('The retry count is: ' + retrycount); //1
*/

// In QA automation we use these operators for adding the values of variables, API response validation, assertion, error handling, and for incrementing or decrementing the value of a variable in loops. 

/*Example: -=
let score = 10;
score = score - 2;
console.log('The score is: ' + score); //8
score -= 2; //decrementing the value of score by 2
console.log('The score is: ' + score); //6
*/

//Real world Example
let statuscode = 200;
let responsetime = 800;

if(statuscode===200 && responsetime<1000){
    console.log("API request successful and response time is valid : TC Passed");}
    else if(responsetime>=1000){
        console.log("API request successful but response time is slow : TC Intermediate");
    }
    else{
        console.log("API request failed : TC Failed");
    }

