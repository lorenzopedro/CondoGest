import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function RegisterSindico(){
  const navigate = useNavigate()
  const [form,setForm] = useState({
    nomeCompleto:'',
    cpf:'',
    email:'',
    telefone:'',
    nomeCondominio:'',
    cnpjCondominio:'',
    enderecoCondominio:'',
    quantidadeUnidades:'',
    password:'',
    confirmPassword:''
  })
  const [error,setError] = useState('')
  const update=(k,v)=>setForm(p=>({...p,[k]:v}))

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    
    if(form.password !== form.confirmPassword){
      setError('Senhas diferentes.')
      return
    }
    
    if(form.password.length < 6){
      setError('Mínimo 6 caracteres para a senha.')
      return
    }
    
    if(!form.cpf || form.cpf.length !== 11){
      setError('CPF deve ter 11 dígitos.')
      return
    }
    
    alert('Cadastro de Síndico enviado com sucesso!')
    navigate('/login')
  }

  return(
    <AuthLayout title="Cadastro de Síndico" subtitle="Complete suas informações administrativas">
      {error && <div className="alert">{error}</div>}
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
        
        <label className="label" htmlFor="cnpjCondominio">CNPJ do Condomínio</label>
        <input className="input" id="cnpjCondominio" value={form.cnpjCondominio} onChange={e=>update('cnpjCondominio',e.target.value)} placeholder="00.000.000/0000-00"/>
        
        <label className="label" htmlFor="enderecoCondominio">Endereço do Condomínio*</label>
        <input className="input" id="enderecoCondominio" value={form.enderecoCondominio} onChange={e=>update('enderecoCondominio',e.target.value)} required/>
        
        <label className="label" htmlFor="quantidadeUnidades">Quantidade de Unidades*</label>
        <input className="input" id="quantidadeUnidades" type="number" value={form.quantidadeUnidades} onChange={e=>update('quantidadeUnidades',e.target.value)} required/>
        
        <label className="label" htmlFor="password">Senha*</label>
        <input className="input" id="password" type="password" value={form.password} onChange={e=>update('password',e.target.value)} required/>
        
        <label className="label" htmlFor="confirmPassword">Confirmar Senha*</label>
        <input className="input" id="confirmPassword" type="password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required/>
        
        <button className="button" type="submit">Cadastrar como Síndico</button>
      </form>
      <div style={{marginTop:'16px',textAlign:'center',fontSize:'14px'}}>
        Já tem conta? <Link to="/login" className="link">Entrar</Link>
      </div>
    </AuthLayout>
  )
}