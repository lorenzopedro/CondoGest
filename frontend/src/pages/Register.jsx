import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'

export default function Register(){
  const [form,setForm] = useState({name:'',email:'',phone:'',condo:'',unit:'',password:'',confirm:''})
  const [error,setError] = useState('')
  const update=(k,v)=>setForm(p=>({...p,[k]:v}))

  function handleSubmit(e){
    e.preventDefault()
    setError('')
    if(form.password!==form.confirm){setError('Senhas diferentes.');return}
    if(form.password.length<6){setError('Mínimo 6 caracteres.');return}
    alert('Cadastro mock enviado!')
  }

  return(
    <AuthLayout title="Cadastro" subtitle="Crie sua conta no CondoGest">
      {error && <div className="alert">{error}</div>}
      <form onSubmit={handleSubmit}>
        <label className="label" htmlFor="name">Nome completo</label>
        <input className="input" id="name" value={form.name} onChange={e=>update('name',e.target.value)} required/>
        
        <label className="label" htmlFor="email">E-mail</label>
        <input className="input" id="email" type="email" value={form.email} onChange={e=>update('email',e.target.value)} required/>
        
        <label className="label" htmlFor="phone">Telefone</label>
        <input className="input" id="phone" value={form.phone} onChange={e=>update('phone',e.target.value)}/>
        
        <label className="label" htmlFor="condo">Condomínio</label>
        <input className="input" id="condo" value={form.condo} onChange={e=>update('condo',e.target.value)} required/>
        
        <label className="label" htmlFor="unit">Unidade</label>
        <input className="input" id="unit" value={form.unit} onChange={e=>update('unit',e.target.value)} required/>
        
        <label className="label" htmlFor="password">Senha</label>
        <input className="input" id="password" type="password" value={form.password} onChange={e=>update('password',e.target.value)} required/>
        
        <label className="label" htmlFor="confirm">Confirmar Senha</label>
        <input className="input" id="confirm" type="password" value={form.confirm} onChange={e=>update('confirm',e.target.value)} required/>
        
        <button className="button" type="submit">Criar conta</button>
      </form>
      <div style={{marginTop:'16px',textAlign:'center',fontSize:'14px'}}>
        Já tem conta? <Link to="/login" className="link">Entrar</Link>
      </div>
    </AuthLayout>
  )
}