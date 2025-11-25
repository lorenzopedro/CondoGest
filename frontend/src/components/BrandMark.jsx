export default function BrandMark({ size = 40 }) {
  return (
    <div style={{display:'flex',alignItems:'center',gap:'8px'}}>
      <svg width={size} height={size} viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="4" y="10" width="40" height="28" rx="8" fill="#2ea38f22"/>
        <path d="M10 34V20c0-2.7 2.3-5 5-5h18c2.7 0 5 2.3 5 5v14" stroke="#1f8676" strokeWidth="2"/>
        <path d="M14 26h20" stroke="#2ea38f" strokeWidth="2"/>
        <circle cx="24" cy="26" r="3" fill="#2ea38f"/>
      </svg>
      <div style={{lineHeight:'1.2'}}>
        <span style={{fontWeight:'bold',color:'#123f3a'}}>CondoGest</span><br/>
        <span style={{fontSize:'11px',color:'#666'}}>Gestão de Condomínios</span>
      </div>
    </div>
  );
}
