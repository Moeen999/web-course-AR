    console.log("JS Async Programming | Day 3")


    // ! lets fetch the data of customer.json file with the help of async await and fetch api without error handling

    // async function getCustomersData(){
    //     // ! agar kisi cheez k data ko fetch krty waqt usmain data na anay ya kisi ghaltri ki waja sy koi masla ho to hum error handling ka use krty hain taki hum usko handle kr saken aur user ko proper message de saken, is k liay ham try catch ka use krty hain, ab ham aik jaan boojh k error ly k aingay taa k catch block kaam kray aur hum usko handle kr saken, is k liay ham aik invalid url ly k aingay

    //     try {
    //         // const response = await fetch("../api/customer.json")
    //          const response = await fetch("invalid-url")
    //     const data = await response.json()
    //     console.log(data)
    //     } catch (error) {
    //         console.error("Error fetching customer data:", error);
    //     }

       
    // }
       

    // getCustomersData()



    // ! lets fetch the data of github users using github users API and with the help of async await and fetch api with error handling

  
async function getGithubUsersData(){
    try {
        const response = await fetch("https://api.github.com/users")
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const data = await response.json()
        // console.log(data)

        // ! now lets display the data in the browser using DOM manipulation
        const githubUsersContainer = document.getElementById("github-users");
        const usersList = document.getElementById("users-list");
        data?.forEach(user => {
            const li = document.createElement("li");
            const loginValue = document.createElement("span");
            const img = document.createElement("img");
            img.src = user?.avatar_url;
            img.alt = user?.login;
            img.width = 50;
            li.appendChild(img);
            li.appendChild(loginValue);
            loginValue.appendChild(document.createTextNode(user?.login));
            usersList.appendChild(li);
        });
    } catch (error) {
        console.error("Error fetching GitHub users data:", error);
    }
}
getGithubUsersData()

