// console.log("Learning About Async Await.")


// async function myData(){

//     const data = await fetch("text.txt")
//     let text = await data.text();
//     document.querySelector(".display").innerHTML = text;

//     console.log("Async await task completed.");

// }

// myData();
// console.log("I will run first and the async await task will be printed after me.")



// ! Promise all method for parallel execution of async tasks.
// before 
// const promise = new Promise((resolve,reject)=>{
//     // any async task below
//     // let success = Math.random() > 0.5;
//     setTimeout(() => {
//         const success = Math.random() > 0.5;
//         if (success) {
//             resolve("Task completed successfully.");
//         } else {
//             reject("Task failed.");
//         }
//     }, 5000);
// });


// after ---> now here will be three parallel async tasks and we will use promise.all to wait for all of them to complete before proceeding.
async function fetchData(){
    const [customerResponse, productsResponse, newsResponse] = await Promise.all([
        fetch("../api/customer.json"),
        fetch("../api/products.json"),
        fetch("../api/news.json")
    ])
    const customerData = await customerResponse.json();
    const productsData = await productsResponse.json();
    const newsData = await newsResponse.json();

    console.log("Customer Data:", customerData);
    console.log("Products Data:", productsData.products);
    console.log("News Data:", newsData.news);
}

fetchData();

console.log("I will run first and the async await task will be printed after me.");


// ! abhi tak sab kuch normal hai q k abhai in teeno async tasks main sy koi bhi aik doosry pr depend nahi kerta. lekin agar aik task doosry pr depend kerta to hum aik task ko complete hone ka wait karain gay phir doosry task ko run karain gay. ye hum aik aik karke karain gay. is k lia hum aik aik karke await ka use karain gay. ye aik aik karke run hoga. lekin agar hum chahain k ye parallel run ho to hum promise.all ka use karain gay.

    