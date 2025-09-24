let  testArry= [2,3,4,5,6];

console.log( testArry.fill("c" , 2, 3));    // value   start end


let temp = [2,3,34,4,4];
let temp2= [...temp];
const result = temp2.filter((item) =>{ return item %2!=0});




console.log(result)


console.log( testArry.filter((item) =>{ return item %2!=0}));



console.log("fileter eg")

const nums = [1,2,3,4,5, 6, 8, 10];


console.log( nums.filter( (item)=> {
    return item %2==0 && item >4;
}));



console.log(  nums.map( (item) =>{
    return item+ 10;
}));



// chaining 

console.log( nums.map( (item)=> {return  item +10}).map((item) => { return item/10}));   // chaining

// reduce



console.log( nums.reduce( (acc, curr) =>{
    acc +=curr;
    return acc;
}, 0) );




