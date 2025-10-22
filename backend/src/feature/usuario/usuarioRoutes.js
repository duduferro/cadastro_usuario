import express from "express";
import { criarUsuario } from "./usuarioController.js";

const router = express.Router();

router.post("/", criarUsuario);

export default router;