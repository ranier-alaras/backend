import * as bookService from "../services/bookService.js";

export const fetchAllBooks = async (req, res) => {
    try {
        const books = await bookService.getAllBooks();
        res.status(200).json(books);
    } catch (error) {
        console.error(error);

        res.status(500).json({
            success: false,
            error: "Unable to retrieve books."
        });
    }
};

export const fetchBookById = async (req, res) => {
    try {
        const book = await bookService.getBookById(req.params.id);

        if (!book) {
            return res.status(404).json({
                success: false,
                error: "Book not found."
            });
        }

        res.status(200).json(book);
    } catch (error) {
        console.error(error);

        res.status(error.statusCode || 500).json({
            success: false,
            error: error.statusCode
                ? error.message
                : "Unable to retrieve book."
        });
    }
};