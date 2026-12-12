// console.log("Async Programming")

// const numbers = [1, 2, 3, 4, 5];
// numbers.forEach(function (item) {
//     setTimeout( () => {
//         console.log(item);
//     }, 1000);
// });

// console.log("I will run first and the foreach loop task will be printed after me.")


// ! 1. JS Async Promises as First.

  const promise = new Promise((resolve,reject)=>{
    // any async task below
    // let success = Math.random() > 0.5;

    // now with the help of setTimeout we can simulate an async task
    let success = Math.random() > 0.5;
    setTimeout(()=>{
    console.log(success);
    if(success){
        resolve("Promise Resolved");
    }
    else{
        reject("Promise Rejected");
    }

  }, 2000)})

  console.log("main to chla jaonga");

  console.log(promise)
