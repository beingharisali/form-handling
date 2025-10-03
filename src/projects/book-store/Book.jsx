import React from "react";

function Book({ bookImage, bookTitle, bookAuthor, id }) {
  console.log(id);
  return (
    <div className="book">
      <h1>{id}</h1>
      <img src={bookImage} alt="" />
      <h3>{bookTitle}</h3>
      <button>{bookAuthor}</button>
    </div>
  );
}

export default Book;
