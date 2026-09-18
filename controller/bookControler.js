import * as bookService from '../services/bookService.js';

export const fetchAllBooks = async (req, res) => {
    const books = await bookService.getAllBooks();
    res.status(200).json(books);
};

export const fetchBookById = async (req, res) => {
    const book = await bookService.getBookById(req.params.id);
    res.status(200).json(book);
};