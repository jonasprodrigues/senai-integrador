
import { useState } from 'react'
import Cabecalho from './Cabecalho'
import MenuLateral from './MenuLateral'
import './PaginaLayout.css'

function PaginaLayout({ children }) {

    const [menuAberto, setMenuAberto] = useState(false)

    function fecharMenu() {
        setMenuAberto(false)
    }

    function alternarMenu() {
        setMenuAberto(!menuAberto)
    }

    
    return (
        <>
            <Cabecalho />

            <div className="layout">

                {/* {!menuAberto && (  */}
                  <button
                      className="botao-menu"
                      onClick={alternarMenu}
                      aria-label="Abrir menu"
                  >
                      ☰
                  </button>
                {/*  )}  */}
                
                {menuAberto && (
                    <div
                        className="fundo-menu"
                        onClick={fecharMenu}
                    />
                )}

                <div className={`container-menu ${menuAberto ? 'menu-aberto' : ''}`}>
                    <MenuLateral fecharMenu={fecharMenu} />
                </div>

                <main className="conteudoLayout">
                    {children}
                </main>

            </div>
        </>
    )
}

export default PaginaLayout
