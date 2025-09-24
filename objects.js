const obj1 = {1 : "a", 2: "b"};

const obj2= {3 :"c", 4:"d"};

//const obj3 = { obj1, obj2};



const obj3 = Object.assign(obj1, obj2);
                            // target , // source



const obj4 = Object.assign(obj1 , obj2, obj3);

console.log(obj3);

console.log(obj4);

const obj5 = { ... obj1,...obj2};

console.log(obj5);


console.log(Object.keys(obj5));

console.log(Object.values(obj5));

console.log(Object.entries(obj5));


console.log( obj5.hasOwnProperty('1'));




