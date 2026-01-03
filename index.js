const mongoose = require("mongoose");

// MongoDB Connection (use MONGO_URI env var if provided)
const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/libraryDB";
mongoose.connect(mongoUri)
  .then(() => console.log(`MongoDB Connected: ${mongoUri}`))
  .catch(err => {
    console.error("MongoDB connection error:", err && err.message ? err.message : err);
    process.exit(1);
  });

/* -----------------------
   Book Schema
----------------------- */
const bookSchema = new mongoose.Schema({
  title: String,
  author: String,
  category: String,
  publishedYear: Number,
  availableCopies: {
    type: Number,
    min: 0
  }
});

/* -----------------------
   Book Model
----------------------- */
const Book = mongoose.model("Book", bookSchema);

/* -----------------------
   INSERT BOOKS (7)
----------------------- */
async function insertBooks() {
  await Book.insertMany([
    { title: "Clean Code", author: "Robert C Martin", category: "Programming", publishedYear: 2008, availableCopies: 5 },
    { title: "Atomic Habits", author: "James Clear", category: "Self Help", publishedYear: 2018, availableCopies: 3 },
    { title: "Deep Work", author: "Cal Newport", category: "Productivity", publishedYear: 2016, availableCopies: 4 },
    { title: "The Alchemist", author: "Paulo Coelho", category: "Fiction", publishedYear: 1993, availableCopies: 2 },
    { title: "You Can Win", author: "Shiv Khera", category: "Motivation", publishedYear: 2014, availableCopies: 1 },
    { title: "Rich Dad Poor Dad", author: "Robert Kiyosaki", category: "Finance", publishedYear: 2017, availableCopies: 6 },
    { title: "Think Like a Monk", author: "Jay Shetty", category: "Self Help", publishedYear: 2020, availableCopies: 0 }
  ]);
  console.log("Books inserted");
}

/* -----------------------
   READ OPERATIONS
----------------------- */

// All books
async function getAllBooks() {
  const books = await Book.find();
  console.log("All Books:", books);
}

// Books by category
async function getBooksByCategory(cat) {
  const books = await Book.find({ category: cat });
  console.log(`Books in ${cat}:`, books);
}

// Books after year 2015
async function getBooksAfter2015() {
  const books = await Book.find({ publishedYear: { $gt: 2015 } });
  console.log("Books after 2015:", books);
}

/* -----------------------
   UPDATE OPERATIONS
----------------------- */

// Increase / Decrease copies
async function updateCopies(id, count) {
  const book = await Book.findById(id);
  if (!book) {
    console.log("Error: Book not found");
    return;
  }

  if (book.availableCopies + count < 0) {
    console.log("Error: Negative stock not allowed");
    return;
  }

  book.availableCopies += count;
  await book.save();
  console.log("Copies updated");
}

// Change category
async function changeCategory(id, newCategory) {
  const book = await Book.findById(id);
  if (!book) {
    console.log("Error: Book not found");
    return;
  }

  book.category = newCategory;
  await book.save();
  console.log("Category updated");
}

/* -----------------------
   DELETE OPERATION
----------------------- */

// Remove book if copies = 0
async function deleteIfNoStock(id) {
  const book = await Book.findById(id);
  if (!book) {
    console.log("Error: Book not found");
    return;
  }

  if (book.availableCopies === 0) {
    await Book.findByIdAndDelete(id);
    console.log("Book deleted due to zero stock");
  } else {
    console.log("Cannot delete: Stock available");
  }
}

/* -----------------------
   FUNCTION CALLS
----------------------- */
// Uncomment ONE BY ONE for demo

// insertBooks();
// getAllBooks();
// getBooksByCategory("Self Help");
// getBooksAfter2015();
// updateCopies("BOOK_ID_HERE", -1);
// changeCategory("BOOK_ID_HERE", "Education");
// deleteIfNoStock("BOOK_ID_HERE");
