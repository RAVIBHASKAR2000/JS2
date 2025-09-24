

const button = document.getElementById('submit');
button.onclick = ((e) =>{
    const height = parseInt(document.getElementById("Height").value);


    console.log(height);
    const weight = parseInt(document.getElementById("Weight").value);
    console.log(weight);
    const result = height * weight;



    const div= document.createElement('div');
    console.log(result);
    div.appendChild(document.createTextNode(result));

    div.style.padding ='20px';

    div.style.margin = '20px';
    document.querySelector('body').appendChild(div);
});



setInterval( function(){
    let clock = document.getElementById('clock');
    let time = new Date();

    
    clock.innerHTML = `<p> ${time.toLocaleTimeString()}</p>`;
    clock.style.color = "white";

    clock.style.padding = "10px";
}, 1000)

