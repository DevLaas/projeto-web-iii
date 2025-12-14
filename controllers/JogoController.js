const Jogo = require("../models/jogo");
const Categoria = require("../models/categoria");

async function cadastrar(req, res) {
    const categorias = await Categoria.find();
    res.render("jogo/cadastrar", { categorias });
}

async function salvar(req, res) {
    const { nome, desenvolvedora, ano, categoria } = req.body;

    const novoJogo = new Jogo({
        nome,
        desenvolvedora,
        ano,
        categoria
    });

    await novoJogo.save();
    res.redirect("/jogos");
}

async function detalhar(req, res) {
    const nome = req.params.nome;
    const jogo = await Jogo.findOne({ nome: nome });

    if (jogo) {
        res.render("jogo/detalhar", { jogo });
    } else {
        res.status(404).render("404");
    }
}

async function relatorio(req, res) {
    const jogos = await Jogo.find();
    res.render("jogo/relatorio", { jogos });
}

async function editar(req, res) {
    const id = req.params.id;
    const jogo = await Jogo.findById(id);
    const categorias = await Categoria.find();
    res.render("jogo/editar", { jogo, categorias });
}

async function atualizar(req, res) {
    const id = req.params.id;
    const { nome, desenvolvedora, ano, categoria } = req.body;

    await Jogo.findByIdAndUpdate(id, {
        nome,
        desenvolvedora,
        ano,
        categoria
    });

    res.redirect("/jogos");
}

async function remover(req, res) {
    const id = req.params.id;
    await Jogo.findByIdAndDelete(id);
    res.redirect("/jogos");
}

module.exports = {
    cadastrar,
    salvar,
    detalhar,
    relatorio,
    editar,
    atualizar,
    remover
};
