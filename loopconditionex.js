//For iteration and validation we will use loops an d conditional statements combinedly.
//Find out if we have 'learning' in the array or not, if we have then print the index of Assra in the array otherwise print "Assra not found in the array"
let users = ['Assra', 'is', 'learning', 'JS', 'basics'];
let flag = false;
for(let user of users){ //conditional is for decision making, assertion and error handling, if we have learning in the array then print the index of Assra in the array otherwise print "Assra not found in the array"
    if(user.includes('learning')){
        console.log(`Learning is found`);
        flag = true;
        break;
    }
    else if(user.includes('Assra'))
    {
        console.log('Assra is found');
        flag = true;
        break;
    }
}
 if(!flag)
    {
        console.log('No data found!!!');
    }