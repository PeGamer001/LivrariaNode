const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: {type: String}, // titulo do livro
    author: {type: String}, // autor do livro
    year: {type: Number}, //ano em que o livro foi publicado
    genre: {type: String}, // gênero do livro
    createdAt:{type: Date, default: Date.now} //data da criação
});


const Book = mongoose.model('Book', bookSchema);

module.exports = Book; //importar para outros arquivos
