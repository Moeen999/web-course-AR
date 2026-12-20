


// ! project ki taraf janay sy pehly ham JS web api of storage k baray main paraingay jsimain localstorage , sessionstorage aur cookies k baray main paraingay aur phir ham aik counter app banayngay jismain ham localstorage ka use krty hue counter ki value ko store krengay taa k jab user page ko reload kare to counter ki value wapis aa jaye aur user ko wapis se 0 sy start na krna paray.

// ! localstorage aur sessionstorage dono hi key value pair main data ko store krty hain aur dono hi data ko string main store krty hain, lekin localstorage ka data browser close hone k baad bhi wapis aa jata hai jab k sessionstorage ka data browser close hone k baad delete ho jata hai. Cookies ka data bhi key value pair main store hota hai lekin cookies ka size limited hota hai aur cookies ka data server ko bheja jata hai jab k localstorage aur sessionstorage ka data sirf client side main store hota hai aur server ko nahi bheja jata.

    // const userInfo = {
    //     name: "Moeen",
    //     age: 25,
    //     city: "Karachi",
    //     country: "Pakistan",
    //     isLoggedIn: true
    // }
    // // localStorage.setItem("name","Moeen")
    // localStorage.setItem("userInfo", JSON.stringify(userInfo))

    // const retrievedUserInfo = JSON.parse(localStorage.getItem("userInfo"))
    // console.log(retrievedUserInfo)


    // session storage
    // sessionStorage.setItem("name", "Moeen")
    // const retrievedName = sessionStorage.getItem("name")
    // console.log(retrievedName)



    //! Now Project: Counter App

    const countElement = document.getElementById("count");
    const incrementButton = document.getElementById("increment");
    const decrementButton = document.getElementById("decrement");
    const resetButton = document.getElementById("reset");
    const saveButton = document.getElementById("save");
    const loadButton = document.getElementById("load");

    let count = 0;

    incrementButton.addEventListener("click", () => {
        count++;
        countElement.textContent = count;
    });

    decrementButton.addEventListener("click", () => {
        if (count > 0) {
            count--;
        }
        countElement.textContent = count;
    });

    resetButton.addEventListener("click", () => {
        count = 0;
        countElement.textContent = count;
    });

    saveButton.addEventListener("click", () => {
        localStorage.setItem("count", count);
    });

    loadButton.addEventListener("click", () => {
        const savedCount = localStorage.getItem("count");
        if (savedCount) {
            count = parseInt(savedCount);
            countElement.textContent = count;
        }
    });
