import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { apiRegisterMorador } from '../services/api'

export default function RegisterMorador(){
  const [form,setForm] = useState({
    nomeCompleto:'',
    cpf:'',
    email:'',
    telefone:'',
    nomeCondominio:'',
    bloco:'',
    apartamento:'',
    veiculoPlaca:'',
    veiculoModelo:'',
    password:'',
    confirmPassword:''
  })
  const [error,setError] = useState('')
  const [success,setSuccess] = useState('')
  const update=(k,v)=>setForm(p=>({...p,[k]:v}))

  async function handleSubmit(e){
    e.preventDefault()
    setError('')
    setSuccess('')

    if(form.password !== form.confirmPassword){
      setError('Senhas diferentes.')
      return
    }

    if(form.password.length < 6){
      setError('Mínimo 6 caracteres para a senha.')
      return
    }

    try {
      await apiRegisterMorador(form)
      setSuccess('Cadastro de morador realizado com sucesso! Agora você já pode fazer login.')
      setForm({
        nomeCompleto:'',
        cpf:'',
        email:'',
        telefone:'',
        nomeCondominio:'',
        bloco:'',
        apartamento:'',
        veiculoPlaca:'',
        veiculoModelo:'',
        password:'',
        confirmPassword:''
      })
    } catch (err) {
      console.error(err)
      setError(err.message || 'Erro ao cadastrar morador.')
    }
  }

  return(
    <AuthLayout title="Cadastro de Morador" subtitle="Complete suas informações pessoais">
      {error && <div className="alert">{error}</div>}
      {success && <div className="success">{success}</div>}
      <form onSubmit={handleSubmit}>
        <label className="label" htmlFor="nomeCompleto">Nome completo*</label>
        <input className="input" id="nomeCompleto" value={form.nomeCompleto} onChange={e=>update('nomeCompleto',e.target.value)} required/>
        
        <label className="label" htmlFor="cpf">CPF*</label>
        <input className="input" id="cpf" value={form.cpf} onChange={e=>update('cpf',e.target.value)} placeholder="000.000.000-00" required/>
        
        <label className="label" htmlFor="email">E-mail*</label>
        <input className="input" id="email" type="email" value={form.email} onChange={e=>update('email',e.target.value)} required/>
        
        <label className="label" htmlFor="telefone">Telefone*</label>
        <input className="input" id="telefone" value={form.telefone} onChange={e=>update('telefone',e.target.value)} placeholder="(11) 99999-9999" required/>
        
        <label className="label" htmlFor="nomeCondominio">Nome do Condomínio*</label>
        <input className="input" id="nomeCondominio" value={form.nomeCondominio} onChange={e=>update('nomeCondominio',e.target.value)} required/>
        
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px'}}>
          <div>
            <label className="label" htmlFor="bloco">Bloco</label>
            <input className="input" id="bloco" value={form.bloco} onChange={e=>update('bloco',e.target.value)}/>
          </div>
          <div>
            <label className="label" htmlFor="apartamento">Apartamento*</label>
            <input className="input" id="apartamento" value={form.apartamento} onChange={e=>update('apartamento',e.target.value)} required/>
          </div>
        </div>
        
        <label className="label" htmlFor="veiculoPlaca">Placa do Veículo</label>
        <input className="input" id="veiculoPlaca" value={form.veiculoPlaca} onChange={e=>update('veiculoPlaca',e.target.value)} placeholder="ABC1D23"/>
        
        <label className="label" htmlFor="veiculoModelo">Modelo do Veículo</label>
        <input className="input" id="veiculoModelo" value={form.veiculoModelo} onChange={e=>update('veiculoModelo',e.target.value)} placeholder="Ex: Honda Civic"/>
        
        <label className="label" htmlFor="password">Senha*</label>
        <input className="input" id="password" type="password" value={form.password} onChange={e=>update('password',e.target.value)} required/>
        
        <label className="label" htmlFor="confirmPassword">Confirmar Senha*</label>
        <input className="input" id="confirmPassword" type="password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required/>
        
        <button className="button" type="submit">Cadastrar como Morador</button>
      </form>
      <div style={{marginTop:'16px',textAlign:'center',fontSize:'14px'}}>
        Já tem conta? <Link to="/login" className="link">Entrar</Link>
      </div>
    </AuthLayout>
  )
}
