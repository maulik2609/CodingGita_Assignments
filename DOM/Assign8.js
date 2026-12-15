let btn = document.getElementById("btn");
document.body.style.backgroundColor = "white";

btn.addEventListener("click", function() {
    if (document.body.style.backgroundColor == "white") {
        document.body.style.backgroundColor = "black";
        btn.innerHTML = "Light Mode";
    }
    else {
        document.body.style.backgroundColor = "white";
        btn.innerHTML = "Dark Mode";
    }
});