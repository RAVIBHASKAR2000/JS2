// for of looops

const arr = [1,2,3,4];


for ( const item of arr){
    console.log(item);
}


const string = "ravi";

let result = "";

for (const ch of string){
    console.log(ch);
    result +=ch;
}


console.log(result);  // ravi 




//maps

const map = new Map();

map.set("IN", "india");

map.set('USA', "USAAA");


console.log(map);



for ( const entries of map.entries())
{
    console.log(entries);
}



for ( const key of map.keys())
{
    console.log(key);
}




for ( const value of map.values())
{
    console.log(value);
}


for (const [key, value ] of map){
    console.log("key---" + key + "   values ---" + value);
}

// MAP is not iterable


const myObject ={
    "name": "nfs",
    "hagag": "hshs",
    "shshsh": "hshsh"
}



// for( const [key, value] of myObject){
//      console.log("key---" + key + "   values ---" + value);
// }

// 

// for in loooppp

for( const key in myObject){
    console.log(key   + "------ "+ myObject[key]);
    
}




const arr1 =[1,2,3,3];


for(const key in arr1)
{
    console.log(key);   // prints index
}

for(const key in arr1)
{
    console.log(arr1[key]);   // prints values
}



// for(const key in map)   // map is not iterable  it doesnt work here
// {
//     console.log(key);
// }


//  FOR EACH loop






const code = ["js", "c++", "oyrhi"];


code.forEach( (item)=> {
    console.log(item);
} );



code.forEach( (item, index)=> {
    console.log(item + " at index -"+ index);
} );


const codingobjarr = [
    {
        name : "java",
        version: "hh"
    },
    {
        name : "c++",
        version: "cc"
    }
]



codingobjarr.forEach((innerobj)=>{
    console.log(innerobj.name + " ----- " + innerobj.version);
});

console.log("//////////////////////////////")
codingobjarr.forEach(({name, version})=>{        // spread 
    console.log(name + " ----- " + version);  
});