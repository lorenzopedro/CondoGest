import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { apiLogin } from '../services/api'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const data = await apiLogin(email, password)

      const unidade =
        data.unidade ||
        ((data.bloco || data.apartamento)
          ? `${data.bloco || ''} ${data.apartamento || ''}`.trim()
          : '')

      const userData = {
        id: data.id,
        nome: data.nome,
        email: data.email,
        tipoUsuario: data.tipoUsuario, 
        condominio: data.condominio,
        unidade,
      }

      localStorage.setItem('userData', JSON.stringify(userData))

      if (userData.tipoUsuario === 'sindico') {
        navigate('/home/sindico')
      } else {
        navigate('/home/morador')
      }
    } catch (err) {
      console.error(err)
      setError(err.message || 'E-mail ou senha inválidos.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthLayout title="Entrar" subtitle="Bem-vindo ao CondoGest">
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label className="label" htmlFor="email">E-mail</label>
        <input
          className="input"
          id="email"
          type="email"
          value={email}
          onChange={e => setEmail(e.target.value)}
          placeholder="voce@condominio.com"
          required
        />

        <label className="label" htmlFor="password">Senha</label>
        <input
          className="input"
          id="password"
          type="password"
          value={password}
          onChange={e => setPassword(e.target.value)}
          placeholder="••••••••"
          required
        />

        <button className="button" type="submit" disabled={loading}>
          {loading ? 'Entrando...' : 'Entrar'}
        </button>
      </form>
      <div style={{ marginTop: '16px', textAlign: 'center', fontSize: '14px' }}>
        Não tem conta? <Link to="/register-type" className="link">Cadastre-se</Link>
      </div>
    </AuthLayout>
  )
}
