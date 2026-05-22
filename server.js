const express = require('express'); // Importa o Express
const connectDB = require("./config/config");
const validateTitle = require("./middlewares/validateTitle"); //importar o validateTitle
const Book = require('./models/book'); //importa o book de book.js
const bookRoutes = require('./routes/bookRoutes');
const app = express(); // Cria uma aplicação Express
connectDB();
app.use(express.json()); // Permite trabalhar com dados JSON
app.use('/api', bookRoutes);
app.use(express.urlencoded({extended: true}));
app.use(express.static("public")); //usar o navegador pro html




// Inicia o servidor na porta 3000
app.listen(4000, () => console.log('Servidor rodando na porta 4000'));