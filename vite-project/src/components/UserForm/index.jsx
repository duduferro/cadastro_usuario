import { useState } from 'react';
import './style.css';

export const UserForm = () => {
    const [dadosFormulario, setDadosFormulario] = useState({
        nome: '',
        email: '',
        senha: ''
    })
    const [carregando, setCarregando] = useState(false)
    const [erro, setErro] = useState('')

    const manipularMudanca = (e) => {
        const { name, value } = e.target
        setDadosFormulario(estadoAnterior => ({
            ...estadoAnterior,
            [name]: value
        }))
        if (erro) setErro('')
    }

    const manipularEnvio = async (e) => {
        e.preventDefault()
        setCarregando(true)
        setErro('')

        try {
            const resposta = await fetch('http://localhost:3333/api/usuarios', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dadosFormulario)
            })

            const dados = await resposta.json()

            if (!resposta.ok) {
                throw new Error(dados.mensagem || 'Erro no cadastro')
            }

            alert('Cadastro realizado com sucesso!')
            
            setDadosFormulario({
                nome: '',
                email: '',
                senha: ''
            })
            
        } catch (erro) {
            setErro(erro.message)
        } finally {
            setCarregando(false)
        }
    }

    return (
        <div className="container-cadastro">
            <h2>Cadastro de Usuário</h2>
            <form onSubmit={manipularEnvio} className="formulario-cadastro">
                <div className="grupo-formulario">
                    <label htmlFor="nome">Nome:</label>
                    <input
                        type="text"
                        id="nome"
                        name="nome"
                        value={dadosFormulario.nome}
                        onChange={manipularMudanca}
                        required
                        disabled={carregando}
                    />
                </div>

                <div className="grupo-formulario">
                    <label htmlFor="email">Email:</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        value={dadosFormulario.email}
                        onChange={manipularMudanca}
                        required
                        disabled={carregando}
                    />
                </div>

                <div className="grupo-formulario">
                    <label htmlFor="senha">Senha:</label>
                    <input
                        type="password"
                        id="senha"
                        name="senha"
                        value={dadosFormulario.senha}
                        onChange={manipularMudanca}
                        required
                        disabled={carregando}
                    />
                </div>

                {erro && <div className="mensagem-erro">{erro}</div>}

                <button 
                    type="submit" 
                    className="botao-enviar"
                    disabled={carregando}
                >
                    {carregando ? 'Cadastrando...' : 'Cadastrar'}
                </button>
            </form>
        </div>
    )
}