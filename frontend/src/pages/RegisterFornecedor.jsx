import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function RegisterFornecedor(){
  const navigate = useNavigate()
  const [form,setForm] = useState({
    nomeEmpresa:'',
    cnpj:'',
    nomeResponsavel:'',
    email:'',
    telefone:'',
    servicoPrestado:'',
    endereco:'',
    condominiosAtendidos:'',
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
    
    alert('Cadastro de Fornecedor enviado com sucesso!')
    navigate('/login')
  }

  return(
    <AuthLayout title="Cadastro de Fornecedor" subtitle="Complete suas informações empresariais">
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label className="label" htmlFor="nomeEmpresa">Nome da Empresa*</label>
        <input className="input" id="nomeEmpresa" value={form.nomeEmpresa} onChange={e=>update('nomeEmpresa',e.target.value)} required/>
        
        <label className="label" htmlFor="cnpj">CNPJ*</label>
        <input className="input" id="cnpj" value={form.cnpj} onChange={e=>update('cnpj',e.target.value)} placeholder="00.000.000/0000-00" required/>
        
        <label className="label" htmlFor="nomeResponsavel">Nome do Responsável*</label>
        <input className="input" id="nomeResponsavel" value={form.nomeResponsavel} onChange={e=>update('nomeResponsavel',e.target.value)} required/>
        
        <label className="label" htmlFor="email">E-mail*</label>
        <input className="input" id="email" type="email" value={form.email} onChange={e=>update('email',e.target.value)} required/>
        
        <label className="label" htmlFor="telefone">Telefone*</label>
        <input className="input" id="telefone" value={form.telefone} onChange={e=>update('telefone',e.target.value)} placeholder="(11) 99999-9999" required/>
        
        <label className="label" htmlFor="servicoPrestado">Serviço Prestado*</label>
        <select className="input" id="servicoPrestado" value={form.servicoPrestado} onChange={e=>update('servicoPrestado',e.target.value)} required>
          <option value="">Selecione o serviço</option>
          <option value="limpeza">Limpeza</option>
          <option value="manutencao">Manutenção</option>
          <option value="seguranca">Segurança</option>
          <option value="jardinagem">Jardinagem</option>
          <option value="outro">Outro</option>
        </select>
        
        <label className="label" htmlFor="endereco">Endereço da Empresa</label>
        <input className="input" id="endereco" value={form.endereco} onChange={e=>update('endereco',e.target.value)}/>
        
        <label className="label" htmlFor="condominiosAtendidos">Condomínios Atendidos</label>
        <textarea className="input" id="condominiosAtendidos" value={form.condominiosAtendidos} onChange={e=>update('condominiosAtendidos',e.target.value)} placeholder="Liste os condomínios que já atende" style={{minHeight: '80px', resize: 'vertical'}}/>
        
        <label className="label" htmlFor="password">Senha*</label>
        <input className="input" id="password" type="password" value={form.password} onChange={e=>update('password',e.target.value)} required/>
        
        <label className="label" htmlFor="confirmPassword">Confirmar Senha*</label>
        <input className="input" id="confirmPassword" type="password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required/>
        
        <button className="button" type="submit">Cadastrar como Fornecedor</button>
      </form>
      <div style={{marginTop:'16px',textAlign:'center',fontSize:'14px'}}>
        Já tem conta? <Link to="/login" className="link">Entrar</Link>
      </div>
    </AuthLayout>
  )
}