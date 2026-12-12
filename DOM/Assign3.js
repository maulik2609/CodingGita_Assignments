let box = document.getElementById("box")
let btn = document.getElementById("btn")

let count = 0

btn.addEventListener("click", function(){

    if (count == 0) {
        box.innerHTML = "Welcome!";
        box.style.backgroundColor = "green";
        count = 1;
    }
    else {
        box.innerHTML = "Hello World";
        box.style.backgroundColor = "blue";
        count = 0;
    }
})