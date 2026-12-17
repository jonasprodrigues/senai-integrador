
import './MenuLateral.css'
import { useNavigate, Link } from 'react-router-dom'

function MenuLateral({ fecharMenu }) {

    const navegar = useNavigate()

    const compartilhar = async () => {

        const link = 'https://integrador-gamma-two.vercel.app/'

        if (navigator.share) {
            await navigator.share({
                title: 'Sistema de Qualidade do Ensino',
                text: 'Acesse o Sistema de Qualidade do Ensino:',
                url: link
            })
        } else {
            await navigator.clipboard.writeText(link)
            alert('Link copiado com sucesso!')
        }

        fecharMenu?.()
    }

    return (
        <aside className="menu-lateral">

            <h2>Menu</h2>

            <ul>
                <li>
                    <Link to="/dashboard" onClick={fecharMenu}>
                        Dashboard
                    </Link>
                </li>

                <li>
                    <Link to="/alunos" onClick={fecharMenu}>
                        Alunos
                    </Link>
                </li>

                <li>
                    <Link to="/professores" onClick={fecharMenu}>
                        Professores
                    </Link>
                </li>

                                
                <li>
                    <a
                        href="https://api.whatsapp.com/send?text=Integrador-gamma-two.vercel.app%2F"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="botao-compartilhar"
                        onClick={fecharMenu}
                    >
                        <i className="bi bi-whatsapp"></i>
                        &nbsp;&nbsp;&nbsp;Compartilhar
                    </a>
                </li>

            </ul>

        </aside>
    )
}

export default MenuLateral
