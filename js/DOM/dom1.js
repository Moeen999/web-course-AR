// console.log("Main ny DOM parhna shuru kr dia hai")

let intro = document.getElementById("intro")
// let intro = document.getElementsByClassName("intro")[0]
// let intro = document.querySelector("p") // by tag name
// let intro = document.querySelector(".intro") // by class name
// let intro = document.querySelector("#intro") // by id name

// let intro = document.getElementsByTagName("p")[0] // by tag name
// console.log(intro.innerText)


// Manipulating the DOM

// content change
// intro.innerText = "Hello World"

// styling change
// intro.style.color = "seagreen"
// intro.style.fontSize = "28px"
// intro.style.fontFamily = "sans-serif"



// Manipulation in DOM using Event Listeners

const btn = document.getElementById("btn")
// Event Listener
btn.addEventListener("click",()=>{
    // alert("Color has been changes successfully!")
    // we also use for user input too
    const userInput  =prompt("Do you want to change the color??")
    if(userInput.toLowerCase() === "yes"){
     intro.style.color = "red"
    }
})