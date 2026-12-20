let para = document.getElementById("para");
let btn1 = document.getElementById("btn1");
let btn2 = document.getElementById("btn2");
let btn3 = document.getElementById("btn3");

btn1.addEventListener("click", function(){
    para.style.color = "red";
});
btn2.addEventListener("click", function(){
    para.style.color = "green";
});
btn3.addEventListener("click",function(){
    para.style.color = "blue";
})
