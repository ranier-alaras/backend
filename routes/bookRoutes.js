import { Router } from "express";
import * as bookController from "../controller/bookControler.js";

const bookRouter = Router();

bookRouter.get("/", bookController.fetchAllBooks);
bookRouter.get("/:id", bookController.fetchBookById);

export default bookRouter;