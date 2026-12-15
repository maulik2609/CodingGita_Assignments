let quotes = [
    {quote: "Believe in yourself", author: "Unknown"},
    {quote: "Never give up", author: "Winston Churchill"},
    {quote: "Dream big", author: "Unknown"},
    {quote: "Work hard and stay humble", author: "Unknown"}
];

let btn = document.getElementById("btn");
let quote = document.getElementById("quote");
let author = document.getElementById("author");

btn.addEventListener("click", function() {
    let random = Math.floor(Math.random() * quotes.length);

    quote.innerHTML = quotes[random].quote;
    author.innerHTML = quotes[random].author;
});