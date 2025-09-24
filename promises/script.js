// const promise = new Promise();


// Q  BlueBird  legacy


const promiseOne = new Promise( function(resolve, reject){
    // db async calls
    // any other network calls - async code
    setTimeout(function(){
        console.log("Aynsc task complete");
        resolve();
    }, 1000)

});


// .then -> resolve
promiseOne.then( function(){
    console.log("promise consumed");
})


new Promise( function(resolve, reject){
    setTimeout( function(){
        console.log("async task 2");
        resolve();
    }, 1000)
}).then( function(){
    console.log(" async resolved completed");
})



const promiseThree = new Promise( function(resolve, reject){
    setTimeout( function(){
        resolve({username : "ravi", email :"email.com"});
    }, 1000);
})


promiseThree.then( function(user){
    console.log(user);
})





const promiseFour = new Promise( function(resolve, reject){
    setTimeout( function(){
        let error  = false;
        if(!error){
            resolve({username: "bhaskar", pass:"123"});
        }
        else{
            reject("error something went wrong");
        }
    }, 1000);
}); 



promiseFour.then( function (user){
    console.log(user);

    return user.username;
}).then(( username)=>{ 
    console.log(username);
}).catch( function(error){
    console.log(error);
    
}).finally(() => console.log("promise is either resolved or rejected")); 







const promiseFive = new Promise( function( resolve, reject){
    setTimeout( function(){
        let error  = false;
        if(!error){
            resolve({username: "bhhahhahaah", pass:"123"});
        }
        else{
            reject("JSS something went wrong");
        }
    }, 1000);
});



async  function consumePromiseFive(){
    try{
        const response = await promiseFive;
        console.log(response);
    }
    catch(error){
        console.log(error);
    }
}


consumePromiseFive();




async function getAllUsers() {

    try{
        const response = await fetch('https://jsonplaceholder.typicode.com/users');


        const data = await response.json();

        console.log(data);
    }
    catch(error){
        console.log("errror" + error);
    }

    
}





// getAllUsers();




