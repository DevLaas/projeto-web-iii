const express = require("express");
const router = express.Router();
const JogoController = require("../controllers/JogoController");
const autenticado = require("../middlewares/autenticado");

router.get("/jogos/cadastrar", JogoController.cadastrar);
router.post("/jogos", JogoController.salvar);

router.get("/jogos/atualizar/:id", autenticado, JogoController.editar);
router.post("/jogos/atualizar/:id", autenticado, JogoController.atualizar);

router.post("/jogos/remover/:id", autenticado, JogoController.remover);

router.get("/jogos", autenticado, JogoController.relatorio);

router.get("/jogos/:nome", autenticado, JogoController.detalhar);

module.exports = router;
