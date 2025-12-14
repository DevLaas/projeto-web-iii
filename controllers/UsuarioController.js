const Usuario = require("../models/usuario");

function cadastrar(req, res) {
    res.render("usuario/cadastrar");
}

async function salvar(req, res) {
    const { nome, email, senha } = req.body;

    const novoUsuario = new Usuario({
        nome,
        email,
        senha
    });

    await novoUsuario.save();

    res.redirect("/login");
}

function login(req, res) {
    res.render("usuario/login");
}

async function autenticar(req, res) {
    const { email, senha } = req.body;

    const usuario = await Usuario.findOne({ email, senha });

    if (usuario) {
        req.session.usuarioLogado = usuario;
        return res.redirect("/"); 
    }

    res.send("Usuário ou senha incorretos!");
}

module.exports = {
    cadastrar,
    salvar,
    login,
    autenticar
};
