const mongoose = require("mongoose")
const Schema = mongoose.Schema

const categoriaSchema = Schema({
    nome: String,
    descricao: String,
    plataforma: String
})

module.exports = mongoose.model("categoria", categoriaSchema)