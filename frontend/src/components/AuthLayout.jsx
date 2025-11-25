import BrandMark from './BrandMark'

export default function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <div className="container-auth">
      <div className="card">
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:'16px'}}>
          <BrandMark/>
          <span style={{fontSize:'12px',color:'#666'}}>v0.1</span>
        </div>
        <h1 className="title">{title}</h1>
        {subtitle && <p style={{fontSize:'14px',marginBottom:'16px',color:'#555'}}>{subtitle}</p>}
        {children}
        {footer && <div style={{marginTop:'20px',textAlign:'center',fontSize:'14px',color:'#555'}}>{footer}</div>}
      </div>
    </div>
  );
}
