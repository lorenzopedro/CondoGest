export default function InputField({id,label,type='text',placeholder,value,onChange,required}){
  return(
    <div className="space-y-1.5">
      <label htmlFor={id} className="label">{label}</label>
      <input id={id} className="input" type={type} placeholder={placeholder} value={value} onChange={onChange} required={required}/>
    </div>
  )
}
