import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard'
import Alunos from './pages/Alunos'


function App() {
 return (
 <BrowserRouter>
 <Routes>
 <Route path="/" element={<Dashboard />} />
 <Route path="/alunos" element={<Alunos />} />
 
 </Routes>
 </BrowserRouter>
 )
}
export default App