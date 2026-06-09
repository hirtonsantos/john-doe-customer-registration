import { useEffect, useState } from 'react'
import { CustomerResponse } from '@app/shared'
import { Skeleton } from './Skeleton'

type ListStatus = 'loading' | 'success' | 'error' | 'empty'

// Formata CPF: 52998224725 -> 529.982.247-25
function formatCpf(cpf: string): string {
  const d = cpf.replace(/\D/g, '')
  if (d.length !== 11) return cpf
  return `${d.slice(0, 3)}.${d.slice(3, 6)}.${d.slice(6, 9)}-${d.slice(9)}`
}

// Cor visual para o badge
const COLOR_MAP: Record<string, string> = {
  Vermelho: '#e63946',
  Laranja: '#f4a261',
  Amarelo: '#e9c46a',
  Verde: '#2a9d8f',
  Azul: '#4361ee',
  Anil: '#3a0ca3',
  Violeta: '#7209b7',
}

export function CustomerList() {
  const [customers, setCustomers] = useState<CustomerResponse[]>([])
  const [status, setStatus] = useState<ListStatus>('loading')

  useEffect(() => {
    fetchCustomers()
  }, [])

  async function fetchCustomers() {
    setStatus('loading')
    try {
      const res = await fetch('/api/customers')
      const json = await res.json()

      if (!res.ok) throw new Error(json.error)

      setCustomers(json.data)
      setStatus(json.data.length === 0 ? 'empty' : 'success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'loading') {
    return (
      <div className="card">
        <h2>Clientes cadastrados</h2>
        <Skeleton lines={4} />
      </div>
    )
  }

  if (status === 'error') {
    return (
      <div className="card">
        <div className="feedback error">
          <p>Erro ao carregar clientes.</p>
        </div>
        <button className="btn-secondary" onClick={fetchCustomers}>
          Tentar novamente
        </button>
      </div>
    )
  }

  if (status === 'empty') {
    return (
      <div className="card empty-state">
        <h2>Nenhum cliente cadastrado</h2>
        <p>Cadastre o primeiro cliente para ve-lo aqui.</p>
      </div>
    )
  }

  return (
    <div className="card">
      <h2>Clientes cadastrados <span className="badge-count">{customers.length}</span></h2>
      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>Nome</th>
              <th>CPF</th>
              <th>E-mail</th>
              <th>Cor</th>
              <th>Data</th>
            </tr>
          </thead>
          <tbody>
            {customers.map((c) => (
              <tr key={c.id}>
                <td>{c.fullName}</td>
                <td className="mono">{formatCpf(c.cpf)}</td>
                <td>{c.email}</td>
                <td>
                  <span
                    className="color-badge"
                    style={{ backgroundColor: COLOR_MAP[c.favoriteColor] || '#999' }}
                  >
                    {c.favoriteColor}
                  </span>
                </td>
                <td className="mono">
                  {new Date(c.createdAt).toLocaleDateString('pt-BR')}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
