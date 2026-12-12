let label = document.getElementById("label")
let btn = document.getElementById("btn")
let input = document.getElementById("input")
let head = document.getElementById("head")

btn.addEventListener("click", function(e){
    e.preventDefault()
    head.innerHTML = "Thank You for Submitting"
})