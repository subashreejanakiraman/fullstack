const books = [
  { title: "JavaScript Basics", author: "John Doe", category: "Technology", available: true },
  { title: "Advanced CSS", author: "Jane Smith", category: "Technology", available: false },
  { title: "Science of Space", author: "Neil A.", category: "Science", available: true },
  { title: "Fictional World", author: "Emily R.", category: "Fiction", available: true }
];
const searchInput = document.getElementById("searchInput");
const categorySelect = document.getElementById("categorySelect");
const booksContainer = document.getElementById("booksContainer");
const noResult = document.getElementById("noResult");

const displayBooks = (list, keyword = "") => {
  booksContainer.innerHTML = "";
  if (list.length === 0) {
    noResult.classList.remove("hidden");
    return; 
  }

  noResult.classList.add("hidden");

  list.forEach(book => {
    const highlightedTitle = keyword
      ? book.title.replace(
          new RegExp(keyword, "gi"),
          match => `<mark>${match}</mark>`
        )
      : book.title;

    booksContainer.innerHTML += `
      <div class="card">
        <h3>${highlightedTitle}</h3>
        <p>Author: ${book.author}</p>
        <p>Category: ${book.category}</p>
        <span class="badge ${book.available ? "available" : "issued"}">
          ${book.available ? "Available" : "Issued"}
        </span>
      </div>
    `;
  });
};
const filterBooks = () => {
  const searchText = searchInput.value.toLowerCase();
  const category = categorySelect.value;

  const filtered = books.filter(book =>
    book.title.toLowerCase().includes(searchText) &&
    (category === "all" || book.category === category)
  );
  displayBooks(filtered, searchText);
};

searchInput.addEventListener("input", filterBooks);
categorySelect.addEventListener("change", filterBooks);
displayBooks(books);