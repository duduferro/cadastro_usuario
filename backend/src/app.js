import express from "express"
import cors from "cors"
import { erroHandler } from "./middleware/erroHandler.js"
import { conn } from "./config/sequelize.js"

import { usuarioModel } from "./feature/usuario/usuarioModel.js"
import  usuarioRoutes  from "./feature/usuario/usuarioRoutes.js"


const app = express()

conn.sync()

app.use(cors({
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    origin: "*",
    credentials: true
}))
app.use(express.json())

app.use("/api/usuarios", usuarioRoutes)

app.use((req, res) => {
    res.status(404).json({mensagem: "Rota não encontrada!"})
})

app.use(erroHandler)

export default app;