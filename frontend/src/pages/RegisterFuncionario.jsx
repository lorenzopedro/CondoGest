import { useState } from 'react'
import { Link } from 'react-router-dom'
import AuthLayout from '../components/AuthLayout'
import { apiRegisterFuncionario } from '../services/api'

export default function RegisterFuncionario(){
  const [form,setForm] = useState({
    nomeCompleto:'',
    cpf:'',
    email:'',
    telefone:'',
    nomeCondominio:'',
    cargo:'',
    turno:'',
    dataAdmissao:'',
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
      await apiRegisterFuncionario(form)
      setSuccess('Cadastro de funcionário realizado com sucesso! Agora você já pode fazer login.')
      setForm({
        nomeCompleto:'',
        cpf:'',
        email:'',
        telefone:'',
        nomeCondominio:'',
        cargo:'',
        turno:'',
        dataAdmissao:'',
        password:'',
        confirmPassword:''
      })
    } catch (err) {
      console.error(err)
      setError(err.message || 'Erro ao cadastrar funcionário.')
    }
  }

  return(
    <AuthLayout title="Cadastro de Funcionário" subtitle="Complete suas informações profissionais">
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
        
        <label className="label" htmlFor="cargo">Cargo*</label>
        <select className="input" id="cargo" value={form.cargo} onChange={e=>update('cargo',e.target.value)} required>
          <option value="">Selecione o cargo</option>
          <option value="porteiro">Porteiro</option>
          <option value="zelador">Zelador</option>
          <option value="faxineiro">Faxineiro</option>
          <option value="jardineiro">Jardineiro</option>
          <option value="outro">Outro</option>
        </select>
        
        <label className="label" htmlFor="turno">Turno de Trabalho</label>
        <select className="input" id="turno" value={form.turno} onChange={e=>update('turno',e.target.value)}>
          <option value="">Selecione o turno</option>
          <option value="manha">Manhã (06h-14h)</option>
          <option value="tarde">Tarde (14h-22h)</option>
          <option value="noite">Noite (22h-06h)</option>
          <option value="integral">Integral</option>
        </select>
        
        <label className="label" htmlFor="dataAdmissao">Data de Admissão</label>
        <input className="input" id="dataAdmissao" type="date" value={form.dataAdmissao} onChange={e=>update('dataAdmissao',e.target.value)}/>
        
        <label className="label" htmlFor="password">Senha*</label>
        <input className="input" id="password" type="password" value={form.password} onChange={e=>update('password',e.target.value)} required/>
        
        <label className="label" htmlFor="confirmPassword">Confirmar Senha*</label>
        <input className="input" id="confirmPassword" type="password" value={form.confirmPassword} onChange={e=>update('confirmPassword',e.target.value)} required/>
        
        <button className="button" type="submit">Cadastrar como Funcionário</button>
      </form>
      <div style={{marginTop:'16px',textAlign:'center',fontSize:'14px'}}>
        Já tem conta? <Link to="/login" className="link">Entrar</Link>
      </div>
    </AuthLayout>
  )
}
