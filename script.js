//code

let selectMenu = document.getElementById("sel");
let para = document.getElementById("para");
let icon = document.getElementById("icon");
let ul = document.querySelector(".options")
let allLis = document.querySelectorAll("ul li")
let once = true;

function select(){
    if(once){
        icon.style.transform = "rotate(180deg)"
        ul.style.cssText = "padding:15px;height:fit-content";
        once = false;
    }
    else{
        icon.style.transform = "rotate(360deg)"
        ul.style.cssText = "padding:0;height:0";
        once = true;
    }
}
selectMenu.addEventListener("click" , function(e){
    select();
})


allLis.forEach(e => {
    e.addEventListener("click" , function(ev){
        para.innerHTML = e.innerHTML;
        select();
    })
})