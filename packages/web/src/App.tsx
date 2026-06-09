import { BrowserRouter, Routes, Route, Link, useLocation } from 'react-router-dom'
import { CustomerForm } from './components/CustomerForm'
import { CustomerList } from './components/CustomerList'

function Nav() {
  const { pathname } = useLocation()

  return (
    <nav className="nav">
      <Link to="/" className={pathname === '/' ? 'active' : ''}>
        Cadastro
      </Link>
      <Link to="/clientes" className={pathname === '/clientes' ? 'active' : ''}>
        Clientes
      </Link>
    </nav>
  )
}

export function App() {
  return (
    <BrowserRouter>
      <div className="container">
        <header>
          <h1>Cadastro de Clientes</h1>
          <Nav />
        </header>
        <main>
          <Routes>
            <Route path="/" element={<CustomerForm />} />
            <Route path="/clientes" element={<CustomerList />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}
