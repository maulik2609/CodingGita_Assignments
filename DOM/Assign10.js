
let task = document.getElementById("task")
let add = document.getElementById("add")
let list = document.getElementById("list")

add.addEventListener("click", function() {

    let value = task.value

    if(value != "") {

        let li = document.createElement("li")

        li.innerHTML = value + " <button class='del'>Delete</button>"

        list.innerHTML += li.outerHTML

        task.value = ""

    }

})

list.addEventListener("click", function(event) {

    if(event.target.className == "del") {
        event.target.parentElement.remove()
    }

})
