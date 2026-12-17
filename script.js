let input = document.getElementById("input")
let btn = document.getElementById("btn")
let result = document.getElementById("result")
let list = document.getElementById("list")
let books = []

let book = localStorage.getItem("books")
books = JSON.parse(book) || []

function display() {
    list.innerHTML = ""


    books.map(function (books, index) {
        list.innerHTML += `<li class="list-group-item  d-flex justify-content-between"> ${books} 
        <button onclick ="deletetask(${index})">❌</button>
         </li>`
    })


}


btn.addEventListener("click", function (event) {
    event.preventDefault()

    let bookname = input.value.trim()
    if (bookname !== "") {
        books.push(bookname)
        localStorage.setItem("books", JSON.stringify(books))

        result.innerHTML = "BOOKS NAMED ADD SUCCESSFULLY🎉🎉🎉🎉"
        setTimeout(function () {
            result.innerHTML = ""
        }, 2000)
        display()
        input.value = ""
    }

})

function deletetask(index) {
    books.splice(index, 1)
    localStorage.setItem("books", JSON.stringify(books))
    display()
}

display()