import { erroHandler } from "../../middleware/erroHandler.js";
import { usuarioModel } from "./usuarioModel.js";

export const criarUsuario = async (req, res, next) => {
    try {
        const { nome, email, senha } = req.body

        const usuarioExiste = await usuarioModel.findOne({ where: { email } })
        if (usuarioExiste) {
            return res.status(400).json({ mensagem: "Email já cadastrado" })
        }

        const usuario = await usuarioModel.create({
            nome,
            email,
            senha
        })

        const { senha: _, ...usuarioCriado } = usuario.toJSON()
        return res.status(201).json(usuarioCriado)

    } catch (error) {
        next(error)
    }
}