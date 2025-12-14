const mongoose = require("mongoose")
const Schema = mongoose.Schema

const jogoSchema = Schema({
    nome: String,
    desenvolvedora: String,
    ano: Number,
    categoria: String
})

module.exports = mongoose.model("jogo", jogoSchema)