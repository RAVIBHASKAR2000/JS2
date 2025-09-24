
const boxes = document.querySelectorAll('.box');
console.log(boxes);



function changeColourFunction(inncomming){
    console.log("clicked");
    let body = document.getElementsByClassName('bodyname')[0];

    body.style.backgroundColor = inncomming;
}

boxes.forEach((item) =>{
    const colour = getComputedStyle(item).backgroundColor;

    item.addEventListener("click", () => changeColourFunction(colour));
})