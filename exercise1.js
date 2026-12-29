/* Find Multiples of 2 and 5
for (let k = 0; k<=100; k++)
{
   if(k%2==0 || k%5==0)
    {
        console.log(k + " is a multiple of 2 and 5");
    } 
}*/

//Find Only 5 numbers which are common multiples of 2 and 5
let count = 0;
for (let k = 0; k<=100; k++)
{
   if(k%2==0 && k%5==0)
    {
        console.log(k + " is a common multiple of 2 and 5");
        count++;
        if(count==5)
        {
            break;
        }
    } 
}