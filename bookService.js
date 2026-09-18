import * as bookmodel from '../models/bookModel.js';

export const fetchAllBooks = async () => {
    const books = await bookmodel.fetchAllBooks();
    return books;
};
export const fetchBookById = async () => {
    const book = await bookmodel.insertBook();
    return book;
};
