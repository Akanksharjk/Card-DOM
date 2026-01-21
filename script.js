var stranger = document.querySelector("h5")
var btn = document.querySelector("#add")
var flag = 0

btn.addEventListener("click",function(){
    if(flag == 0){
        stranger.innerHTML = "Friend"
        stranger.style.color = "green"
        btn.innerHTML = "Remove Friend"
        flag = 1
    }else{
        stranger.innerHTML = "Stranger"
        stranger.style.color = "red"
        btn.innerHTML = "Add Friend"
        flag = 0
    }
})