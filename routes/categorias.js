const express = require("express");
const router = express.Router();
const CategoriaController = require("../controllers/CategoriaController");
const autenticado = require("../middlewares/autenticado");

router.get("/categorias/cadastrar", CategoriaController.cadastrar);
router.post("/categorias", CategoriaController.salvar);

router.get("/categorias/editar/:id", autenticado, CategoriaController.editar);
router.post("/categorias/editar/:id", autenticado, CategoriaController.atualizar);

router.post("/categorias/remover/:id", autenticado, CategoriaController.remover);

router.get("/categorias", autenticado, CategoriaController.relatorio);
router.get("/categorias/:nome", autenticado, CategoriaController.detalhar);

module.exports = router;
