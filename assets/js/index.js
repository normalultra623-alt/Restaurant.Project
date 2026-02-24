const navIco=document.querySelector("#header .nav-ico")
const navUl=document.querySelector("#header ul")

navIco.addEventListener("click",function(){
    navUl.classList.toggle("active")
})