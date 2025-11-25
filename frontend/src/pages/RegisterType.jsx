import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function RegisterType() {
  const [selectedOption, setSelectedOption] = useState(null);
  const navigate = useNavigate();

  const handleSelectOption = (option) => {
    setSelectedOption(option);
  };

  const handleContinue = () => {
    if (!selectedOption) {
      alert('Por favor, selecione uma opção para continuar.');
      return;
    }
    
    navigate(`/register/${selectedOption}`);
  };

  return (
    <div className="container-auth">
      <div className="card">
        <h1 className="title">CondoGest</h1>
        <p style={{ textAlign: 'center', marginBottom: '24px', color: '#666' }}>
          Gestão de Condomínios
        </p>

        <h2 className="title" style={{ textAlign: 'center', fontSize: '20px' }}>
          Como deseja se cadastrar?
        </h2>
        <p style={{ textAlign: 'center', marginBottom: '24px', fontSize: '14px' }}>
          Selecione o tipo de perfil para continuar
        </p>

        <div style={{ marginBottom: '24px' }}>
          <div 
            style={{ 
              padding: '16px', 
              border: `2px solid ${selectedOption === 'morador' ? '#2ea38f' : '#ccc'}`, 
              borderRadius: '8px', 
              marginBottom: '12px', 
              cursor: 'pointer',
              backgroundColor: selectedOption === 'morador' ? '#f0f9f7' : 'transparent',
              transition: 'all 0.2s ease'
            }}
            onClick={() => handleSelectOption('morador')}
          >
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>Morador</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>Residente do condomínio</p>
          </div>
          
          <div 
            style={{ 
              padding: '16px', 
              border: `2px solid ${selectedOption === 'funcionario' ? '#2ea38f' : '#ccc'}`, 
              borderRadius: '8px', 
              marginBottom: '12px', 
              cursor: 'pointer',
              backgroundColor: selectedOption === 'funcionario' ? '#f0f9f7' : 'transparent',
              transition: 'all 0.2s ease'
            }}
            onClick={() => handleSelectOption('funcionario')}
          >
            <h3 style={{ fontSize: '16px', fontWeight: '600', marginBottom: '4px' }}>Funcionário</h3>
            <p style={{ fontSize: '14px', color: '#666' }}>Porteiro, zelador ou outro funcionário</p>
          </div>
        </div>

        <button className="button" onClick={handleContinue}>
          Continuar Cadastro
        </button>

        <p style={{ textAlign: 'center', marginTop: '16px', fontSize: '14px' }}>
          Já tem uma conta? <Link to="/login" className="link">Faça login</Link>
        </p>
      </div>
    </div>
  );
}
