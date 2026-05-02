const searchForm = document.getElementById("searchForm");
const searchInput = document.getElementById("searchInput");
const resultContainer = document.getElementById("resultContainer");

searchForm.addEventListener("submit", (e)=> {
    e.preventDefault();

    if(!searchInput.value){
        return
    }

    const userName = searchInput.value;
    
    resultContainer.innerHTML = "";
    const loader = document.createElement("div");
    loader.classList.add("loader");
    resultContainer.append(loader);

    fetchData(userName);

    searchForm.reset();
})

async function fetchData(userName){
    try{
        const response = await fetch(`https://api.github.com/users/${userName}`);
        if (!response.ok){
            if (response.status=="404"){
                throw new Error(`User not found...`);
            }
            else{
                throw new Error(`Error: ${response.status}`);
            }
        }
        const data = await response.json();
        updateUI(data);
    }
    catch(err){
        resultContainer.innerHTML = `<h1 style="text-align: "center";">${err.message}</h1>`
    }
}

function updateUI(data){

    resultContainer.innerHTML = 
    `
            <div id="profileDiv">
                <div id="profilePic"><img src=${data.avatar_url} alt=""></div>
                <p id="name">${data.name}</p>
                <p id="bio">${data.bio}</p>
            </div>
            <div id="profileInfo">
                <div id="userName"><h1>${data.login}</h1></div>
                <div id="infoDiv">
                    <div id="followers">
                        <p>Followers</p>
                        <p>${data.followers}</p>
                    </div>
                    <div id="following">
                        <p>Following</p>
                        <p>${data.following}</p>
                    </div>
                    <div id="repos">
                        <p>Respos</p>
                        <p>${data.public_repos}</p>
                    </div>
                </div>
                <a href=${data.html_url} target="_blank"><button id="visitProfileBtn">Visit Profile</button></a>
    `
    
    if(!data.bio){
        document.getElementById("bio").textContent = "";
    }
}
