const results = document.getElementById("results");
const username = document.getElementById("Search-bar");
const search_button = document.getElementById("search");
const reset_button = document.getElementById("res");

search_button.addEventListener("click",()=>{

if (username.value =="" ){
    alert("please enter a username");
} else{
    
    UserFetch();
}
})



async function UserFetch(){
let response = await fetch(`https://api.github.com/users/${username.value}`);
let data =  await response.json();
console.log(data);
if(!response.ok){
  let p =   document.createElement("p");
    p.textContent =  `${data.message}`;
    p.style.color = "white";
    results.appendChild(p);
}else{
    let image = document.createElement("img");
    image.src = data.avatar_url;
    results.appendChild(image);
    let h1 = document.createElement("h1");
    h1.textContent = data.login;
    results.appendChild(h1);
}
}
reset_button.addEventListener("click",()=>{
    results.innerHTML = "";
    username.value = "";
})