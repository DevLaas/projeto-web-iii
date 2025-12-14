function autenticado(req, res, next) {
    if (req.session && req.session.usuarioLogado) {
        return next();
    }
    return res.redirect("/login");
}

module.exports = autenticado;