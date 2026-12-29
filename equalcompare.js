// We will learn about == and === operators in JavaScript. These operators are used for comparison, but they have different behaviors when it comes to type coercion.

//                             ==    (copare values only, loosely typed)
// The == operator is known as the equality operator. It compares two values for equality, but it performs type coercion if the values are of different types. This means that it will convert one or both values to a common type before making the comparison.
// loosely verify the equality of two values, allowing for type coercion. It checks if the values are equal after converting them to a common type if necessary.

//                             "It can hide a bug"

// Example: JS convert the type before comparison and make it equal
//agar yehi examples JAVA main hoty to result  false hota q k java main type conversion ni hoti, but JS loosely typed language hai is liye type conversion ho jati hai aur result true aata hai.
console.log(5 == '5'); // true (number and string are considered equal after type coercion)
console.log(true == 1); // true (boolean and number are considered equal after type coercion)
console.log(null == undefined); // true (null and undefined are considered equal)

//    === (compare values and types without conversion, strictly typed)

//Good QA will use ===, if wrong data type comes in API/UI It would be easily detectable and will not be converted to correct data type and will fail the test case, so that QA can raise a bug for wrong data type.

//If you are going to do assertion then always use === in either UI or API validation

// The === operator is known as the strict equality operator. It compares both the value and the type of the operands. If the values are of different types, it will return false without performing any type coercion.
// strictly verify the equality of two values, without allowing for type coercion. It checks if the values are equal and of the same type.
// Example: JS does not convert the type before comparison and make it equal
console.log(5 === '5');// false (number and string are not considered equal without type coercion)

//UI Automation Testing: In UI automation testing, we often need to compare values retrieved from the user interface with expected values. Using the === operator ensures that both the value and type match, which is crucial for accurate validation of UI elements and their properties.

/*Example: ==
let statusCode = '200'; // Retrieved from UI element
if(statusCode==200){
    console.log('Request successful');
}
else{
    console.log('Request failed');
}*/

//Example: === 
let statusCode = '200'; // Retrieved from UI element
if(statusCode===200){
    console.log('Request successful');
}
else{
    console.log('Request failed');
}