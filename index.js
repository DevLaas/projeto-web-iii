const express = require("express");
const app = express();
const mongoose = require("mongoose");
const session = require("express-session");
require('dotenv/config');

mongoose.connect("mongodb+srv://laas5_db_user:Ofq8OdA0XF8hcsa7@laas5.fhckyoe.mongodb.net/jogos?retryWrites=true&w=majority&appName=laas5");

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.use(session({
    secret: "rafaelparaprefeito2026",
    resave: false,
    saveUninitialized: true
}));

const jogosRoutes = require("./routes/jogos");
const categoriasRoutes = require("./routes/categorias");
const usuariosRoutes = require("./routes/usuarios");

app.use("/", usuariosRoutes);
app.use("/", jogosRoutes);
app.use("/", categoriasRoutes);

app.get("/", function(req, res) {
    res.render("index");
});

app.use(function(req, res) {
    res.status(404).render("404");
});

app.listen("999", function() {
    console.log("Projeto funcionando na porta 999");
});

app.listen(process.env.PORT, function(){
console.log("Servidor iniciado");
});
