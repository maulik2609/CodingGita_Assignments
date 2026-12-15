let increase = document.getElementById("increase")
let decrease = document.getElementById("Decrease")
let reset = document.getElementById("reset")
let head = document.getElementById("head")

let count =0

increase.addEventListener("click" , function(){
    count++
    head.innerHTML = count
    if(count>=0){
        head.style.color = "green"
    }
    else{
        head.style.color = "red"
    }
})

decrease.addEventListener("click" , function(){
    count--
    head.innerHTML = count
    if(count>=0){
        head.style.color = "green"
    }
    else{
        head.style.color = "red"
    }
})

reset.addEventListener("click" , function(){
    count = 0
    head.innerHTML = 0
    head.style.color = "green"
})