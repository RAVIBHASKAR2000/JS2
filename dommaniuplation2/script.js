const div = document.createElement('div');

div.className = "main";
div.id = "myID";

div.setAttribute("title", "generate title");

div.style.backgroundColor = "#1f88ebff";

div.style.padding = "12px";
//div.innerText = "new div added"

const addText = document.createTextNode("new div added");

div.appendChild(addText);


document.body.appendChild(div);


///////////////////////////////////////////



function addLanguge(langName){
    const liiteam = document.createElement('li');
    liiteam.innerHTML =  `${langName}`;

    document.querySelector('.langauge').appendChild(liiteam);
}


addLanguge('pyhton');
addLanguge('Java');


function addOptiLanguage(langName){
    const liiteam = document.createElement('li');
    liiteam.appendChild(document.createTextNode(langName));


    document.querySelector('.langague').appendChild(liiteam);
}


