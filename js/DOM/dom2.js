console.log("hey this is day 2 of learning about the JS DOM Concept")

// QuerySelectorAll in JS DOM

const allParas = document.querySelectorAll("p");
// new lets change the color of all the paragraphs to red
console.log(allParas);

allParas.forEach((para)=>{
    para.style.color = "red";   
})


// ! Now lets jumpt towards the detail overview of the EVENT in JS DOM
//* Different elements in the DOM can generate different types of events. For example, a button can generate a click event, an input field can generate a change event, and so on.

// ! There are different types of events in JS DOM

    // todo: Click Event
    const clickBtn = document.getElementById("clickBtn");
    // clickBtn.addEventListener("click", ()=>{
    //     alert("Button Clicked");
    // })

clickBtn.addEventListener("dblclick", ()=>{
        alert("Button was Clicked twice");
    })
    
    // todo: Change Event
    const changeInput = document.getElementById("changeInput");
    changeInput.addEventListener("change", ()=>{
        console.log(`Input Changed to: ${changeInput.value}`);
    })

    // todo: Focus Event
    const focusInput = document.getElementById("focusInput");
    focusInput.addEventListener("focus", ()=>{
        console.log("Input Focused");
    })


    // todo: mouse move event ono button 

    // clickBtn.addEventListener("mousemove", ()=>{
    //     alert("Mouse is moving over the button");
    // })

    // todo: mouse out event on button
    clickBtn.addEventListener("mouseout", ()=>{
        alert("Mouse is out of the button");
    })

    // todo: keys events on input field
    const keyInput = document.getElementById("keyInput");
    keyInput.addEventListener("keydown", (event)=>{
        console.log(`Key Pressed: ${event.key}`);
    })


    // todo: submit event on form
    const form = document.getElementById("myForm");
    form.addEventListener("submit", (event)=>{
            event.preventDefault(); //! Prevents the default form submission behavior of our page on submitting a form.
            console.log("Form Submitted");
    })




    // ! JS DOM Animations
    const btn = document.querySelector("button")
    function myAnimatedMove(){
        let id = null;
        const animation_element = document.querySelector(".animation");
         let pos = 0;
  clearInterval(id);
  id = setInterval(frame, 5);
  function frame() {
    if (pos == 350) {
      clearInterval(id);
    } else {
      pos++; 
      animation_element.style.bottom = pos  + "px"; 
      animation_element.style.right = pos + "px"; 
    }
  }
    }

    
