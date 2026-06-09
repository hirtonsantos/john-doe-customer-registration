import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { customerSchema, CustomerInput, RAINBOW_COLORS } from '@app/shared'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { applyCpfMask } from '../utils/cpf-mask'

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

export function CustomerForm() {
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const navigate = useNavigate()

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<CustomerInput>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      fullName: '',
      cpf: '',
      email: '',
      favoriteColor: undefined,
      notes: '',
    },
  })

  async function onSubmit(data: CustomerInput) {
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/customers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })

      const result = await response.json()

      if (!response.ok) {
        throw new Error(result.error || 'Erro ao cadastrar')
      }

      setStatus('success')
      reset()
    } catch (err) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error ? err.message : 'Erro ao cadastrar cliente',
      )
    }
  }

  if (status === 'success') {
    return (
      <div className="feedback success">
        <h2>Cadastro realizado com sucesso!</h2>
        <p>Seus dados foram salvos. Obrigado!</p>
        <div className="success-actions">
          <button type="button" onClick={() => setStatus('idle')}>
            Novo cadastro
          </button>
          <button type="button" className="btn-secondary" onClick={() => navigate('/clientes')}>
            Ver clientes
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate>
      {status === 'error' && (
        <div className="feedback error" role="alert">
          <p>{errorMessage}</p>
        </div>
      )}

      <div className="field">
        <label htmlFor="fullName">Nome completo</label>
        <input
          id="fullName"
          type="text"
          placeholder="Ex: Maria da Silva"
          {...register('fullName')}
        />
        {errors.fullName && (
          <span className="field-error">{errors.fullName.message}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="cpf">CPF</label>
        <Controller
          name="cpf"
          control={control}
          render={({ field }) => (
            <input
              id="cpf"
              type="text"
              placeholder="000.000.000-00"
              maxLength={14}
              value={field.value}
              onChange={(e) => field.onChange(applyCpfMask(e.target.value))}
              onBlur={field.onBlur}
            />
          )}
        />
        {errors.cpf && (
          <span className="field-error">{errors.cpf.message}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">E-mail</label>
        <input
          id="email"
          type="email"
          placeholder="email@exemplo.com"
          {...register('email')}
        />
        {errors.email && (
          <span className="field-error">{errors.email.message}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="favoriteColor">Cor preferida</label>
        <select id="favoriteColor" {...register('favoriteColor')}>
          <option value="">Selecione uma cor</option>
          {RAINBOW_COLORS.map((color) => (
            <option key={color} value={color}>
              {color}
            </option>
          ))}
        </select>
        {errors.favoriteColor && (
          <span className="field-error">{errors.favoriteColor.message}</span>
        )}
      </div>

      <div className="field">
        <label htmlFor="notes">Observacoes</label>
        <textarea
          id="notes"
          rows={4}
          placeholder="Informacoes adicionais (opcional)"
          {...register('notes')}
        />
        {errors.notes && (
          <span className="field-error">{errors.notes.message}</span>
        )}
      </div>

      <button type="submit" disabled={status === 'loading'}>
        {status === 'loading' ? 'Enviando...' : 'Enviar cadastro'}
      </button>
    </form>
  )
}
