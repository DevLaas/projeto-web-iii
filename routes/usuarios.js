const express = require("express");
const router = express.Router();
const UsuarioController = require("../controllers/UsuarioController");

router.get("/usuarios/cadastrar", UsuarioController.cadastrar);
router.post("/usuarios", UsuarioController.salvar);

router.get("/login", UsuarioController.login);
router.post("/login", UsuarioController.autenticar);

module.exports = router;
