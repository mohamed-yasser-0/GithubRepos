let result = document.querySelector(".get-repos");
let inpt = document.querySelector("[type='text']");
let button = document.querySelector(".get-button");
let container = document.querySelector(".show-data");

button.onclick = function(){
    if(inpt.value === ""){
        console.log("none")
    }else{
        fetch(`https://jsonplaceholder.typicode.com/posts`)
    .then(response => response.json())
    .then(data => {
        // Empty the container           https://api.github.com/users/ElzeroWebSchool/repos
        container.innerHTML = ""
        // add loop
        data.forEach(repo => {
        // Create The Main Div Element
            let mainDiv = document.createElement("div");
        // mainDiv.add class
            mainDiv.classList.add("repo-box")
        // Create Repo Name Text
            mainDiv.innerHTML = `
                "userId": ${repo.userId} <br>
                "id": ${repo.id} <br>
                "title": ${repo.title} <br>
                "body": ${repo.body}
            `;
        // Create Repo URL Anchor
        //     let url = document.createElement("a");
        // // Create Repo Url Text
        //     let Text = document.createTextNode("Visit");
        // // Append The Repo Url Text To Anchor Tag
        //     url.appendChild(Text);
        // // Add Thje Hypertext Reference "href"
        //     url.href = `https://jsonplaceholder.typicode.com/posts/${repo.id    }`;
        // Set Attribute Blank
        //     url.setAttribute("target","_blank");
        // // Append Url Anchor To Main Div
        //     mainDiv.appendChild(url)
        // // add starts
        //     let start = document.createElement("span")
        // // add text starts
        //     let textStart = document.createTextNode(`⭐>${repo.stargazers_count}`)
        // // append text
        //     start.appendChild(textStart)
        // // append starts
        //     mainDiv.appendChild(start)
        // mainDiv in .show-data
            container.appendChild(mainDiv)
        });

        })
        inpt.value = ""
    }
}