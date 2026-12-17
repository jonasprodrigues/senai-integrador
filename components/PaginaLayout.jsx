import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'
import './PaginaLayout.css'
import Botao from './Botao'
import CampoTexto from './CampoTexto'
import reactLogo from '../assets/react.svg'

import { useState } from 'react'

function PaginaLayout({ children }) {
    const [count, setCount] = useState(0)

  
  return (
    <>
      <Cabecalho />

      <div className="layout">
        <MenuLateral />

        <main className="conteudoLayout">
          {children}
        </main>
      </div>
            
      <CampoTexto
      label="Cadastre seu E-mail para receber nossas
      novidades:"
      tipo="email"
      />
      <Botao>Cadastrar</Botao>
      <div>
      
        <a href="https://vite.dev" target="_blank">
          
        </a>
        <a href="https://react.dev" target="_blank">

        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">

        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      
    </>
  )
}

export default PaginaLayout