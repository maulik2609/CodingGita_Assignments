let box = document.getElementById("box")
box.style.backgroundColor = "white"
document.addEventListener("keypress" , function(){
    if(document.key = " "){
        if(box.style.backgroundColor == "white"){
            box.style.backgroundColor = "red"
        }else if(box.style.backgroundColor == "red"){ 
            box.style.backgroundColor = "green"
        }else if(box.style.backgroundColor == "green"){
            box.style.backgroundColor = "blue"
        }else{
            box.style.backgroundColor = "white"  
        }
}
})