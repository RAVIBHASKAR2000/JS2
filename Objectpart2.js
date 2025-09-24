
const course = {
    coursname :" hindi",
    price: 999,

    courseInstructor : "hitesh"
}


const { courseInstructor, price} = course;   // destructuring


const {courseInstructor : instructor} = course;   // alias 



function calculate(...num){   // rest operator
    return num;
}


console.log(calculate(100, 200, 333));



function calculate1(num1, num2, ...num){
    return num;
}


console.log(calculate1(102,33,44,1234));

