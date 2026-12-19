let task = document.getElementById("task")
let add = document.getElementById("add")
let list = document.getElementById("list")

add.addEventListener("click", function() {

    let li = document.createElement("li")
    li.innerHTML = task.value

    let del = document.createElement("button")
    del.innerHTML = "Delete"

    li.appendChild(del)

    del.addEventListener("click", function() {
        li.remove()
    })

    list.appendChild(li)

    task.value = ""

})

let submit = document.getElementById("sub")
submit.addEventListener("submit" , function(e){
    e.preventDefault()
})