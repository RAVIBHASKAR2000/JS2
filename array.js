const arr1 = [0,2,3,4,4, "hdhdhdhhd"];



// resizebale

// mix of datatype

//  accessed by index

// console.log(arr[0]);

//  

// console.log(arr1);


// const matrix = [ [1,2,3,4], [3,4], [1,3]];

// const flattend = matrix.map((row) => {
//     return row;
// }).reduce( (acc, curr)=>{
//     curr.forEach(element => {
//         acc.push(element);
//     });
//     return acc;
// } , []);


// console.log(flattend);



// const nested = [1,[2,[3, [4,5]]], 6];

// nested1 =[]

// let  count =0;
// function deep (nested1, nested, count){
    
//     if(count == nested.length){
//         return;
//     }
//     if(typeof nested[count] === "number"){
//         nested1.push(nested[count]);
       
//     }
//     else{
//         deep(nested1, nested[count], 0);
//     }
//     deep(nested1, nested, count+1);
// };

// deep(nested1, nested, 0);;
// // console.log(nested1);


// console.log(nested)

// function deep2(nested){
//     return nested.reduce((acc, curr)=>{
//         if(typeof curr === "number"){
//             acc.push(curr);
//         }
//         else{
//             acc= acc.concat(deep2(curr));
//         }

//         return acc;
//     }, [])
// }


// console.log(deep2(nested));




// //nested sum;

// const nested = [1,[2,[3, [4,5]]], 6];


// const arr = [1,2,3,4];

// let sum =0;
// arr.forEach( (item)=> sum +=item );


// console.log(sum)



// let sum2=0;
// //let index =0;

// function nestedSum(nested, index){
//     if(index == nested.length){
//         return;
//     }
    
//     if(typeof nested[index] === "number"){
//         sum2 += nested[index];
//     }
//     else{
//         nestedSum(nested[index], 0);
//     }

//     nestedSum(nested, index+1);
// }

// nestedSum(nested, 0);

// console.log(sum2);




// function nestedSum2(nested){
//     return nested.reduce((acc, curr)=>{
//         if(typeof curr ==="number"){
//             acc += curr;
//         }
//         else{   

//             acc += nestedSum2(curr);

//         }

//         return acc;
//     }, 0 )
// }



// console.log(nestedSum2(nested));

// Flatten to Unique
//Deep-flatten an array but remove duplicates while preserving order.

const nested = [1,[2,[2, [4,5]]], 5];

// let obj = {};
// let index=0;

// let result =[];

// function nestedSum2(nested, index){
//     if(index == nested.length){
//         return;
//     }
//     if(typeof nested[index] ==="number"){
//         if( ! (nested[index] in obj ))
//         {
//             obj[nested[index]] ="";
//         }
//     }
//     else{
//         nestedSum2(nested[index], 0);
//     }
//     nestedSum2(nested, index+1);
    

// }


// nestedSum2(nested, 0);


// for( const [key, value] of Object.entries(obj)){
//     result.push(parseInt(key));
// }

// console.log(result);



let obj = new Set();

function nestedSum2(nested){
    for(const  item of nested){
        if(typeof item ==="number"){
            obj.add(item);
        }
        else{
            nestedSum2(item);
        }
    }
    

}


nestedSum2(nested); //converts to array


console.log(obj);


console.log( [... obj]) // spread;


