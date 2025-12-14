const Categoria = require("../models/categoria");

function cadastrar(req, res) {
    res.render("categoria/cadastrar");
}

async function salvar(req, res) {
    const { nome, descricao, plataforma } = req.body;

    const novaCategoria = new Categoria({
        nome,
        descricao,
        plataforma
    });

    await novaCategoria.save();
    res.redirect("/categorias");
}

async function detalhar(req, res) {
    const nome = req.params.nome;
    const categoria = await Categoria.findOne({ nome: nome });

    if (categoria) {
        res.render("categoria/detalhar", { categoria });
    } else {
        res.status(404).render("404");
    }
}

async function relatorio(req, res) {
    const categorias = await Categoria.find();
    res.render("categoria/relatorio", { categorias });
}

async function editar(req, res) {
    const id = req.params.id;
    const categoria = await Categoria.findById(id);
    res.render("categoria/editar", { categoria });
}

async function atualizar(req, res) {
    const id = req.params.id;
    const { nome, descricao, plataforma } = req.body;

    await Categoria.findByIdAndUpdate(id, {
        nome,
        descricao,
        plataforma
    });

    res.redirect("/categorias");
}

async function remover(req, res) {
    const id = req.params.id;
    await Categoria.findByIdAndDelete(id);
    res.redirect("/categorias");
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
