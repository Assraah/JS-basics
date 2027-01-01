/*
1. indexOf()
2. includes()
3. slice() vs spice()
4. loops using for loop
5. sum of elements:
   2 approaches:
    1. long approach
    2. reduction approach (reduce())

6. Even or Odd:
   2 approaches:
    1. long approach
    2. reduction approach (filter())

7. map() vs filter() vs reduce()
8. QA Auutomation basic approach
*/

/*1.indexof() -Position of an element in an array
let arr=[1,2,3,4];

let index = arr.indexOf(3);
console.log("The index of three  is "   + index);*/

/*2. includes() Verify whether the value is included in the array or not

let arr1 = [10,20,30,40];

let isAvailable = arr1.includes(100); //returns a boolean value(true/false)
console.log('Element exists: ' + isAvailable);*/

/*3. slice() (extract part of an array without modifying the original array)
//use to extract the items
let arr1 = [10,20,30,40,50];
let slicearr1 = arr1.slice(2,4) //Syntax -(start index - end index) end index is excluded
console.log('The sliced array is: ' + slicearr1);*/


/*3. splice() (its a destructive method because it will update the original array)
//splice is used to delete the next items
let arr = [10,20,30,40,50];
let splicearr = arr.splice(2,1) //Syntax -(start index - end index) end index is not excluded
//kon sy index sy delete krna start krna hai or kon sy element tak delet krna hai 
console.log('The spliced array is: ' + splicearr);
console.log('The original array is: ' + arr);*/

// in QA we mostly use slice method bcz it extract the data without modifying the array

/*4. iterating array  using for loop (long approach)
let arr = ['Assra', 'is', 'a', 'QA', 'Engineer']; 
for(let i=0; i<arr.length;i++ )
{
    console.log(arr[i]);
}*/
/*Finding Sum (long approach)
let arr1 = [10,20,30,40,50]; 
let sum =0;
for(let i=0; i<arr1.length;i++ )
{
    sum = sum + arr1[i];
}
    console.log('The sum of elements is: ' + sum);*/

//Reduced approach
/*
two things:
1.accumulator
2.current value


let arr1 = [10,20,30,40,50]; 
//jo cheez loop main ho ri thi woh cheez yeh function kry ga 1,1 kr k sab ele ko iterate kry ga
let sum = arr1.reduce((acc,ele ) => acc+ele, 0) //(acc matlab sum or element and yeh 0 sy start ho ga)
    console.log('The sum of elements is: ' + sum);*/ 

/*Even Odd with long approach
let arr = [11,12,13,14,15,16];
//challenge - print a new array of even numbers
let evenScore = [];
for(let i=0; i<arr.length; i++){
    if(arr[i]%2===0)
    {
        evenScore.push(arr[i]) //push kr dy ga yeh func empty array main even values
    }
}
console.log(evenScore);*/

//another approach using filter()
let arr =[11,12,13,14,15,16];
let evenScore = arr.filter(score => score%2===0)//score woh value hai jo new array main insert krni hai
//or agar woh element 0 k barabar ho ga to woh filter kr dy ga array main 
//second parameter action ko btata hai or first wala 'score' array main insertion krta jay ga
console.log(evenScore);

//filter() helps in segregation/separation 
//for example if a space is appearing between text we appply filter with space to separate the space from the text

//map() if we want to double/multiply
let double = evenScore.map(score=> score*3)
console.log(double); //[36,42,48]

//reduce() 
let sum = double.reduce((acc,val)=> acc+val, 0)
console.log(sum);

/*Automation purposes:
Check if value exists or not -> includes()
find the index of an element/position of an elementr ->indexOf()
*/