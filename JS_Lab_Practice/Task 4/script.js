let btn = document.getElementById("btn");
let colors = ["pink", "green", "blue", "yellow"];
let index = 0;
btn.addEventListener("click", function(){
    document.body.style.backgroundColor = colors[index];
    index++;
    if(index === colors.length){
        index = 0;
    }
});