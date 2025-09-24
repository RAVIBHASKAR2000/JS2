
var users  =["ravi", "bhasja", "hnshsh", "ssjsj"];




console.log(users.slice(1,4));   

/*
Returns a copy of a section of an array. For both start and end, a negative index can be used to indicate an offset from the end of the array. For example, -2 refers to the second to last element of the array.

@param start
The beginning index of the specified portion of the array. If start is undefined, then the slice begins at index 0.

@param end
The end index of the specified portion of the array. This is exclusive of the element at the index 'end'. If end is undefined, then the slice extends to the end of the array.
*/




//   SPLICE

const result = users.splice(0,2,"HI");

console.log(result);  // splice returns the removed elements, NOT the modified array.
/*
Removes first 2 elements → [ "ravi", "bhasja" ]
2️⃣ Inserts "HI" at index 0.
3️⃣ Mutates users.
*/

console.log(users);



//  result = users.splice(0,2,"HI", "BYE");
