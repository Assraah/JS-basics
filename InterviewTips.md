1. Why === is very important 
Ans.  Explained in equalcompare.js
2. Short Circuit behaviour
Ans. When test case is passing we put:

Conditional execution: to mark the test case pass or fail

true && console.log("Executed");

false && console.log("Skipped");

3. Constructor way/Advanced way: -Interview question
let arr = new Array(3); //empty slot ki 3 size wali array create kry ga
let arr1 = new Array('assra', 'is', 'a', 1, true, 'QA', 'automation', 'engineer'); //array with values in it

4. Sparce array - Interview question
// to print the size of an array we use a parameter called length
let arr2 = new Array(3);    
console.log(arr2.length); //3
console.log(arr2[0]); //undefined
console.log(arr2[1]); //undefined
console.log(arr2[2]); //undefined