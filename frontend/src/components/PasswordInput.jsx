import { useState } from 'react'

export default function PasswordInput({id,label='Senha',value,onChange,required}){
  const [show,setShow] = useState(false)
  return(
    <div className="space-y-1.5">
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <input id={id} className="input pr-12" type={show?'text':'password'} placeholder="••••••••" value={value} onChange={onChange} required={required}/>
        <button type="button" className="btn btn-ghost absolute right-1.5 top-1.5 h-8 px-2 text-xs" onClick={()=>setShow(!show)}>
          {show?'Ocultar':'Mostrar'}
        </button>
      </div>
    </div>
  )
}
