import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Home() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')

  useEffect(() => {
    const userData = localStorage.getItem('userData')

    if (!userData) {
      navigate('/login')
      return
    }

    setUser(JSON.parse(userData))
  }, [navigate])

  const getFirstName = (fullName) => {
    if (!fullName) return ''
    return fullName.split(' ')[0]
  }

  const handleLogout = () => {
    if (confirm('Deseja realmente sair?')) {
      localStorage.removeItem('userData')
      navigate('/login')
    }
  }

  const announcements = [
    { id: 1, title: 'Manutenção do Elevador', date: '15/03/2024', priority: 'alta' },
    { id: 2, title: 'Assembleia Geral', date: '20/03/2024', priority: 'media' },
    { id: 3, title: 'Limpeza da Piscina', date: '10/03/2024', priority: 'baixa' }
  ]

  const expenses = [
    { category: 'Condomínio', amount: 'R$ 350,00', dueDate: '05/03/2024', status: 'pago' },
    { category: 'Fundo de Reserva', amount: 'R$ 50,00', dueDate: '05/03/2024', status: 'pago' },
    { category: 'Água', amount: 'R$ 80,00', dueDate: '10/03/2024', status: 'pendente' }
  ]

  const services = [
    { name: 'Solicitar Reserva', icon: '🏢', description: 'Salão de festas' },
    { name: 'Registrar Ocorrência', icon: '📝', description: 'Problemas e solicitações' },
    { name: 'Acesso Visitantes', icon: '👥', description: 'Cadastrar visitantes' },
    { name: 'Encomendas', icon: '📦', description: 'Controle de encomendas' }
  ]

  if (!user) {
    return (
      <div className="container-home">
        <div className="loading">Carregando...</div>
      </div>
    )
  }

  return (
    <div className="container-home">
      <header className="header-home">
        <div className="header-content">
          <div className="user-info">
            <h1>Olá, {getFirstName(user.name)}!</h1>
            <p>{user.condo} • {user.unit}</p>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </header>

      <nav className="nav-tabs">
        <button 
          className={`tab ${activeTab === 'dashboard' ? 'active' : ''}`}
          onClick={() => setActiveTab('dashboard')}
        >
          🏠 Início
        </button>
        <button 
          className={`tab ${activeTab === 'finance' ? 'active' : ''}`}
          onClick={() => setActiveTab('finance')}
        >
          💰 Financeiro
        </button>
        <button 
          className={`tab ${activeTab === 'services' ? 'active' : ''}`}
          onClick={() => setActiveTab('services')}
        >
          🔧 Serviços
        </button>
      </nav>

      <main className="main-content">
        
        {activeTab === 'dashboard' && (
          <div className="dashboard">
            <div className="cards-grid">
              <div className="summary-card">
                <div className="card-icon">💰</div>
                <div className="card-content">
                  <h3>Condomínio</h3>
                  <p className="amount">R$ 350,00</p>
                  <p className="status paid">Pago</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="card-icon">📝</div>
                <div className="card-content">
                  <h3>Ocorrências</h3>
                  <p className="amount">2</p>
                  <p className="status pending">Pendentes</p>
                </div>
              </div>
              
              <div className="summary-card">
                <div className="card-icon">📦</div>
                <div className="card-content">
                  <h3>Encomendas</h3>
                  <p className="amount">1</p>
                  <p className="status waiting">Para retirar</p>
                </div>
              </div>
            </div>

            <section className="section">
              <h2>📢 Avisos Importantes</h2>
              <div className="announcements-list">
                {announcements.map(announcement => (
                  <div key={announcement.id} className={`announcement-item priority-${announcement.priority}`}>
                    <div className="announcement-content">
                      <h4>{announcement.title}</h4>
                      <p>Data: {announcement.date}</p>
                    </div>
                    <span className={`priority-badge ${announcement.priority}`}>
                      {announcement.priority === 'alta' ? '🔥' : 
                       announcement.priority === 'media' ? '⚠️' : 'ℹ️'}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="section">
              <h2>🚀 Serviços Rápidos</h2>
              <div className="services-grid">
                {services.map((service, index) => (
                  <button key={index} className="service-card">
                    <span className="service-icon">{service.icon}</span>
                    <span className="service-name">{service.name}</span>
                    <span className="service-desc">{service.description}</span>
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'finance' && (
          <div className="finance">
            <section className="section">
              <h2>💰 Suas Finanças</h2>
              <div className="expenses-list">
                {expenses.map((expense, index) => (
                  <div key={index} className="expense-item">
                    <div className="expense-info">
                      <h4>{expense.category}</h4>
                      <p>Vencimento: {expense.dueDate}</p>
                    </div>
                    <div className="expense-details">
                      <span className="amount">{expense.amount}</span>
                      <span className={`status ${expense.status}`}>
                        {expense.status === 'pago' ? '✅ Pago' : '⏳ Pendente'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="services">
            <section className="section">
              <h2>🔧 Todos os Serviços</h2>
              <div className="all-services-grid">
                <button className="service-card-large">
                  <span className="icon">🏢</span>
                  <div className="content">
                    <h3>Reserva de Áreas</h3>
                    <p>Salão de festas, churrasqueira, quadra</p>
                  </div>
                </button>
                
                <button className="service-card-large">
                  <span className="icon">📝</span>
                  <div className="content">
                    <h3>Ocorrências</h3>
                    <p>Reportar problemas e solicitações</p>
                  </div>
                </button>
                
                <button className="service-card-large">
                  <span className="icon">👥</span>
                  <div className="content">
                    <h3>Visitantes</h3>
                    <p>Cadastrar e gerenciar visitantes</p>
                  </div>
                </button>
                
                <button className="service-card-large">
                  <span className="icon">📦</span>
                  <div className="content">
                    <h3>Encomendas</h3>
                    <p>Acompanhar entregas</p>
                  </div>
                </button>
                
                <button className="service-card-large">
                  <span className="icon">🚗</span>
                  <div className="content">
                    <h3>Veículos</h3>
                    <p>Cadastrar veículos</p>
                  </div>
                </button>
                
                <button className="service-card-large">
                  <span className="icon">📋</span>
                  <div className="content">
                    <h3>Regulamento</h3>
                    <p>Consultar regras do condomínio</p>
                  </div>
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
