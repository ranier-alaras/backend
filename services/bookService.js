import * as bookModel from "../models/bookModel.js";

export const getAllBooks = async () => {
    return await bookModel.fetchAllBooks();
};

export const getBookById = async (id) => {
    const bookId = Number(id);

    if (!Number.isSafeInteger(bookId) || bookId <= 0) {
        const error = new Error("A valid book ID is required.");
        error.statusCode = 400;
        throw error;
    }

    return await bookModel.fetchBookById(bookId);
};