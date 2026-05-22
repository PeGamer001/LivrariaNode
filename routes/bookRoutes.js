const express = require("express"); //arquivo que vai armazenar todas as rotas
const router = express.Router();

const bookController = require('../controllers/bookController');
const validateTitle = require("../middlewares/validateTitle");
const Book = require("../models/book");

router.post("/books", validateTitle, bookController.createBook); 

router.get("/books", bookController.listBook);

router.get("/books/:id", bookController.listById);

router.patch("/books/:id", validateTitle, bookController.editBook);

router.delete("/books/:id", bookController.deleteBook);




module.exports = router;

