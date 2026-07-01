const BASE_URL = "http://localhost:3000";


// Page Load


window.onload = () => {

    loadAvailableBooks();
    loadBorrowedBooks();
    loadReturnedBooks();

};


// Add Book


async function addBook() {

    const bookName = document.getElementById("bookName").value.trim();

    const author = document.getElementById("author").value.trim();

    if (!bookName || !author) {

        alert("Please fill all fields.");

        return;

    }

    const response = await fetch(`${BASE_URL}/books`, {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify({

            bookName,

            author

        })

    });

    const data = await response.json();

    alert(data.message);

    document.getElementById("bookName").value = "";

    document.getElementById("author").value = "";

    loadAvailableBooks();

}


// Available Books


async function loadAvailableBooks() {

    const response = await fetch(`${BASE_URL}/books`);

    const data = await response.json();

    const availableBooks = data.books.filter(

        book => book.status === "Available"

    );

    displayAvailableBooks(availableBooks);

}


// Display Available Books


function displayAvailableBooks(books) {

    const container = document.getElementById("availableBooks");

    container.innerHTML = "";

    if (books.length === 0) {

        container.innerHTML = "<h3 style='color:white'>No Available Books</h3>";

        return;

    }

    books.forEach(book => {

        container.innerHTML += `

        <div class="card">

            <h3>${book.bookName}</h3>

            <p><strong>Author :</strong> ${book.author}</p>

            <p>Status : ${book.status}</p>

            <button
                class="borrow-btn"
                onclick="borrowBook(${book.id})">

                Borrow Book

            </button>

        </div>

        `;

    });

}


// Borrow Book


async function borrowBook(id) {

    const response = await fetch(

        `${BASE_URL}/borrow/${id}`,

        {

            method: "POST"

        }

    );

    const data = await response.json();

    alert(data.message);

    loadAvailableBooks();

    loadBorrowedBooks();

}


// Load Borrowed Books


async function loadBorrowedBooks() {

    const response = await fetch(`${BASE_URL}/borrow`);

    const data = await response.json();

    displayBorrowedBooks(data.borrowedBooks);

}


// Display Borrowed Books


function displayBorrowedBooks(books) {

    const container = document.getElementById("borrowedBooks");

    container.innerHTML = "";

    if (books.length === 0) {

        container.innerHTML = "<h3 style='color:white'>No Borrowed Books</h3>";

        return;

    }

    books.forEach(book => {

        container.innerHTML += `

        <div class="card">

            <h3>${book.Book.bookName}</h3>

            <p><strong>Author :</strong> ${book.Book.author}</p>

            <p><strong>Borrow Date :</strong> ${formatDate(book.borrowDate)}</p>

            <p><strong>Due Date :</strong> ${formatDate(book.dueDate)}</p>

            <p class="fine">

                Current Fine : ₹${calculateFine(book.dueDate)}

            </p>

            <button
                class="return-btn"
                onclick="returnBook(${book.Book.id})">

                Return Book

            </button>

        </div>

        `;

    });

}

// Return Book


async function returnBook(id) {

    const response = await fetch(

        `${BASE_URL}/return/${id}`,

        {

            method: "PUT"

        }

    );

    const data = await response.json();

    alert(`Book Returned Successfully\nFine : ₹${data.fine}`);

    loadAvailableBooks();

    loadBorrowedBooks();

    loadReturnedBooks();

}

// Load Returned Books


async function loadReturnedBooks() {

    const response = await fetch(`${BASE_URL}/return`);

    const data = await response.json();

    displayReturnedBooks(data.returnedBooks);

}


// Display Returned Books


function displayReturnedBooks(books) {

    const container = document.getElementById("returnedBooks");

    container.innerHTML = "";

    if (books.length === 0) {

        container.innerHTML = "<h3 style='color:white'>No Returned Books</h3>";

        return;

    }

    books.forEach(book => {

        container.innerHTML += `

        <div class="card">

            <h3>${book.Book.bookName}</h3>

            <p><strong>Author :</strong> ${book.Book.author}</p>

            <p><strong>Returned On :</strong> ${formatDate(book.returnDate)}</p>

            <p class="fine">

                Fine Paid : ₹${book.fine}

            </p>

        </div>

        `;

    });

}


// Date Formatter


function formatDate(date) {

    return new Date(date).toLocaleString("en-IN", {

        day: "2-digit",

        month: "short",

        year: "numeric",

        hour: "2-digit",

        minute: "2-digit"

    });

}

function calculateFine(dueDate) {

    const now = new Date();

    const due = new Date(dueDate);

    if (now <= due) {

        return 0;

    }

    const hours = Math.ceil((now - due) / (1000 * 60 * 60));

    return hours * 10;

}