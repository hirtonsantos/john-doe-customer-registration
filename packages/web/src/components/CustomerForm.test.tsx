import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import '@testing-library/jest-dom'
import { BrowserRouter } from 'react-router-dom'
import { CustomerForm } from './CustomerForm'

const mockFetch = vi.fn()
global.fetch = mockFetch

function renderForm() {
  return render(
    <BrowserRouter>
      <CustomerForm />
    </BrowserRouter>,
  )
}

describe('CustomerForm', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  it('deve renderizar todos os campos do formulario', () => {
    renderForm()

    expect(screen.getByLabelText('Nome completo')).toBeInTheDocument()
    expect(screen.getByLabelText('CPF')).toBeInTheDocument()
    expect(screen.getByLabelText('E-mail')).toBeInTheDocument()
    expect(screen.getByLabelText('Cor preferida')).toBeInTheDocument()
    expect(screen.getByLabelText('Observacoes')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Enviar cadastro' })).toBeInTheDocument()
  })

  it('deve aplicar mascara de CPF ao digitar', async () => {
    const user = userEvent.setup()
    renderForm()

    const cpfInput = screen.getByLabelText('CPF')
    await user.type(cpfInput, '52998224725')

    expect(cpfInput).toHaveValue('529.982.247-25')
  })

  it('deve exibir erros de validacao ao submeter vazio', async () => {
    const user = userEvent.setup()
    renderForm()

    await user.click(screen.getByRole('button', { name: 'Enviar cadastro' }))

    await waitFor(() => {
      expect(screen.getByText('Nome deve ter pelo menos 3 caracteres')).toBeInTheDocument()
    })
  })

  it('deve exibir mensagem de sucesso apos cadastro', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: true,
      json: async () => ({ success: true, data: { id: '1' } }),
    })

    const user = userEvent.setup()
    renderForm()

    await user.type(screen.getByLabelText('Nome completo'), 'Maria da Silva')
    await user.type(screen.getByLabelText('CPF'), '52998224725')
    await user.type(screen.getByLabelText('E-mail'), 'maria@email.com')
    await user.selectOptions(screen.getByLabelText('Cor preferida'), 'Azul')

    await user.click(screen.getByRole('button', { name: 'Enviar cadastro' }))

    await waitFor(() => {
      expect(screen.getByText('Cadastro realizado com sucesso!')).toBeInTheDocument()
    })
  })

  it('deve exibir mensagem de erro quando API falha', async () => {
    mockFetch.mockResolvedValueOnce({
      ok: false,
      json: async () => ({ success: false, error: 'CPF ja cadastrado' }),
    })

    const user = userEvent.setup()
    renderForm()

    await user.type(screen.getByLabelText('Nome completo'), 'Maria da Silva')
    await user.type(screen.getByLabelText('CPF'), '52998224725')
    await user.type(screen.getByLabelText('E-mail'), 'maria@email.com')
    await user.selectOptions(screen.getByLabelText('Cor preferida'), 'Azul')

    await user.click(screen.getByRole('button', { name: 'Enviar cadastro' }))

    await waitFor(() => {
      expect(screen.getByText('CPF ja cadastrado')).toBeInTheDocument()
    })
  })
})
