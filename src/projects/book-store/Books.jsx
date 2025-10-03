import React from "react";
import "./index.css";
import { booksData } from "./booksData";
import Book from "./Book";

function Books() {
  return (
    <div>
      <div></div>
      <h1 style={{ textAlign: "center" }}>Books</h1>
      <div className="books">
        {booksData.map((meriBook) => {
          return (
            <Book
              //   bookTitle={meriBook.bookTitle}
              //   bookAuthor={meriBook.bookAuthor}
              //   bookImage={meriBook.bookImage}
              {...meriBook}
              // spread operator
            />
          );
        })}
      </div>
    </div>
  );
}

export default Books;
