import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  apiCriarReserva,
  apiGetAvisos,
  apiGetAreas,
  apiGetReservasMorador,
  apiGetForum,
  apiCriarForumMessage
} from '../services/api'

const STATUS = {
  PENDENTE: 0,
  APROVADA: 1,
  RECUSADA: 2
}

function labelStatus(status) {
  if (status === STATUS.APROVADA) return 'Aprovada'
  if (status === STATUS.RECUSADA) return 'Recusada'
  return 'Pendente'
}

export default function MoradorHome() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('dashboard')

  const [areas, setAreas] = useState([])

  const defaultAreas = [
    {
      id: 'piscina',
      nome: 'Piscina',
      descricao: 'Área de lazer com piscina adulta e infantil',
      emoji: '🏊'
    },
    {
      id: 'salao',
      nome: 'Salão de Festas',
      descricao: 'Ambiente climatizado para eventos e comemorações',
      emoji: '🎉'
    },
    {
      id: 'churrasqueira',
      nome: 'Churrasqueira',
      descricao: 'Espaço gourmet para confraternizações',
      emoji: '🍖'
    },
    {
      id: 'quadra',
      nome: 'Quadra Poliesportiva',
      descricao: 'Quadra para esportes variados',
      emoji: '🏀'
    }
  ]

  const [reserva, setReserva] = useState({
    areaId: '',
    data: '',
    horario: '',
    observacoes: ''
  })

  const [avisos, setAvisos] = useState([])
  const [loadingAvisos, setLoadingAvisos] = useState(false)
  const [msgReserva, setMsgReserva] = useState('')
  const [erroReserva, setErroReserva] = useState('')
  const [minhasReservas, setMinhasReservas] = useState([])

  const [forumForm, setForumForm] = useState({
    tipo: 'reclamacao',
    mensagem: ''
  })
  const [forumMessages, setForumMessages] = useState([])
  const [loadingForum, setLoadingForum] = useState(false)
  const [msgForum, setMsgForum] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('userData')
    if (!stored) {
      navigate('/login')
      return
    }

    const parsed = JSON.parse(stored)

    if (parsed.tipoUsuario !== 'morador') {
      navigate('/login')
      return
    }

    setUser(parsed)

    carregarAreas(parsed)
    carregarAvisos(parsed)
    carregarReservas(parsed)
    carregarForum(parsed)
  }, [navigate])

  async function carregarAreas(u) {
    try {
      const data = await apiGetAreas(u.condominio)
      if (Array.isArray(data) && data.length > 0) {
        setAreas(data)
      } else {
        setAreas(defaultAreas)
      }
    } catch (err) {
      console.error('Erro ao carregar áreas', err)
      setAreas(defaultAreas)
    }
  }

  async function carregarAvisos(u) {
    setLoadingAvisos(true)
    try {
      const data = await apiGetAvisos(u.condominio)
      setAvisos(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar avisos', err)
    } finally {
      setLoadingAvisos(false)
    }
  }

  async function carregarReservas(u) {
    try {
      const data = await apiGetReservasMorador(u.email)
      setMinhasReservas(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar reservas do morador', err)
    }
  }

  async function carregarForum(u) {
    setLoadingForum(true)
    try {
      const data = await apiGetForum(u.condominio)
      setForumMessages(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar fórum', err)
    } finally {
      setLoadingForum(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('userData')
    navigate('/login')
  }

  const handleReservaChange = (field, value) => {
    setReserva(prev => ({ ...prev, [field]: value }))
  }

  const handleEnviarReserva = async (e) => {
    e.preventDefault()
    setMsgReserva('')
    setErroReserva('')

    if (!reserva.areaId || !reserva.data || !reserva.horario) {
      setErroReserva('Preencha área, data e horário.')
      return
    }

    const selectedArea = areas.find(a => a.id === reserva.areaId) ||
      defaultAreas.find(a => a.id === reserva.areaId)

    try {
      await apiCriarReserva({
        condominio: user.condominio,
        areaId: reserva.areaId,
        areaNome: selectedArea ? selectedArea.nome : '',
        data: reserva.data,
        horario: reserva.horario,
        observacoes: reserva.observacoes,
        moradorEmail: user.email,
        moradorNome: user.nome,
        unidade: user.unidade
      })

      setMsgReserva('Reserva enviada para aprovação do síndico.')
      setReserva({ areaId: '', data: '', horario: '', observacoes: '' })
      await carregarReservas(user)
    } catch (err) {
      console.error(err)
      setErroReserva('Erro ao enviar reserva. Tente novamente.')
    }
  }

  const getFirstName = (fullName) => {
    if (!fullName) return ''
    return fullName.split(' ')[0]
  }

  const condoName = user?.condominio || 'Condomínio'
  const unidade = user?.unidade || ''

  const handleForumChange = (field, value) => {
    setForumForm(prev => ({ ...prev, [field]: value }))
  }

  const handleForumSubmit = async (e) => {
    e.preventDefault()
    setMsgForum('')
    if (!forumForm.mensagem.trim()) return

    try {
      await apiCriarForumMessage({
        condominio: user.condominio,
        tipo: forumForm.tipo,
        mensagem: forumForm.mensagem.trim(),
        autor: user.nome,
        unidade: user.unidade
      })

      setForumForm({ tipo: 'reclamacao', mensagem: '' })
      setMsgForum('Mensagem enviada com sucesso!')
      await carregarForum(user)
    } catch (err) {
      console.error(err)
      setMsgForum('Erro ao enviar mensagem.')
    }
  }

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
            <h1>Olá, {getFirstName(user.nome)}!</h1>
            <p>
              {condoName}
              {unidade && ` • ${unidade}`}
            </p>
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
          className={`tab ${activeTab === 'forum' ? 'active' : ''}`}
          onClick={() => setActiveTab('forum')}
        >
          💬 Fórum
        </button>
      </nav>

      <main className="main-content">
        {activeTab === 'dashboard' && (
          <div className="dashboard">
            {/* Áreas */}
            <section className="section">
              <h2>🏢 Áreas disponíveis para reserva</h2>
              <div className="cards-grid">
                {areas.map(area => (
                  <button
                    key={area.id}
                    type="button"
                    className="summary-card"
                    onClick={() => handleReservaChange('areaId', area.id)}
                    style={{
                      border:
                        reserva.areaId === area.id
                          ? '2px solid #2ea38f'
                          : '1px solid #f1f1f1',
                      boxShadow:
                        reserva.areaId === area.id
                          ? '0 0 0 1px #c2f0e7, 0 2px 8px rgba(0,0,0,0.12)'
                          : '0 2px 8px rgba(0,0,0,0.1)',
                      textAlign: 'left'
                    }}
                  >
                    <div className="card-icon">{area.emoji || '🏢'}</div>
                    <div className="card-content">
                      <h3>{area.nome}</h3>
                      <p
                        style={{
                          fontSize: '13px',
                          color: '#555',
                          marginTop: '4px'
                        }}
                      >
                        {area.descricao}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Solicitar reserva */}
            <section className="section">
              <h2>📅 Solicitar reserva de área comum</h2>

              {msgReserva && (
                <div
                  className="alert"
                  style={{
                    background: '#e7f6f3',
                    borderColor: '#2ea38f',
                    color: '#123f3a',
                    marginBottom: '12px'
                  }}
                >
                  {msgReserva}
                </div>
              )}
              {erroReserva && (
                <div className="alert" style={{ marginBottom: '12px' }}>
                  {erroReserva}
                </div>
              )}

              <div
                className="summary-card"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch'
                }}
              >
                <div style={{ marginBottom: '12px' }}>
                  <p style={{ fontSize: '14px', color: '#555' }}>
                    Escolha uma área, data e horário para solicitar sua reserva.
                    O síndico receberá a solicitação e poderá aprovar ou entrar
                    em contato em caso de conflito.
                  </p>
                </div>

                <form
                  onSubmit={handleEnviarReserva}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div>
                    <label className="label" htmlFor="areaId">
                      Área
                    </label>
                    <select
                      id="areaId"
                      className="input"
                      value={reserva.areaId}
                      onChange={e =>
                        handleReservaChange('areaId', e.target.value)
                      }
                    >
                      <option value="">Selecione uma área</option>
                      {areas.map(area => (
                        <option key={area.id} value={area.id}>
                          {area.nome}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      gap: '12px'
                    }}
                  >
                    <div>
                      <label className="label" htmlFor="data">
                        Data
                      </label>
                      <input
                        id="data"
                        className="input"
                        type="date"
                        value={reserva.data}
                        onChange={e =>
                          handleReservaChange('data', e.target.value)
                        }
                      />
                    </div>
                    <div>
                      <label className="label" htmlFor="horario">
                        Horário
                      </label>
                      <input
                        id="horario"
                        className="input"
                        type="time"
                        value={reserva.horario}
                        onChange={e =>
                          handleReservaChange('horario', e.target.value)
                        }
                      />
                    </div>
                  </div>

                  <div>
                    <label className="label" htmlFor="observacoes">
                      Observações
                    </label>
                    <textarea
                      id="observacoes"
                      className="input"
                      placeholder="Ex.: aniversário, quantidade de pessoas..."
                      value={reserva.observacoes}
                      onChange={e =>
                        handleReservaChange('observacoes', e.target.value)
                      }
                    />
                  </div>

                  <button className="button" type="submit">
                    Enviar solicitação
                  </button>
                </form>
              </div>
            </section>

            {/* Mural de avisos */}
            <section className="section">
              <h2>📢 Mural de avisos do síndico</h2>

              {loadingAvisos && (
                <div className="loading">Carregando avisos...</div>
              )}

              {!loadingAvisos && avisos.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Ainda não há avisos publicados para este condomínio.
                </p>
              )}

              {!loadingAvisos && avisos.length > 0 && (
                <div className="announcements-list">
                  {avisos.map(aviso => (
                    <div
                      key={aviso.id || aviso._id}
                      className="announcement-item priority-baixa"
                    >
                      <div className="announcement-content">
                        <h4>{aviso.titulo}</h4>
                        <p
                          style={{
                            fontSize: '12px',
                            color: '#888',
                            marginBottom: '6px'
                          }}
                        >
                          {aviso.criadoEm
                            ? new Date(aviso.criadoEm).toLocaleString('pt-BR')
                            : ''}
                        </p>
                        <p>{aviso.mensagem}</p>
                      </div>
                      <span className="priority-badge">🗣️</span>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Minhas reservas (notificação de status/feedback) */}
            <section className="section">
              <h2>📋 Minhas reservas</h2>
              {minhasReservas.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Você ainda não possui reservas registradas.
                </p>
              )}

              {minhasReservas.length > 0 && (
                <div className="expenses-list">
                  {minhasReservas.map(res => (
                    <div key={res.id} className="expense-item">
                      <div className="expense-info">
                        <h4>{res.areaNome || 'Área'}</h4>
                        <p>
                          Data: {res.data} • Horário: {res.horario}
                        </p>
                      </div>
                      <div className="expense-details">
                        <span className="amount">
                          {labelStatus(res.status)}
                        </span>
                        {res.feedbackSindico && (
                          <span
                            style={{
                              display: 'block',
                              fontSize: '12px',
                              marginTop: '4px',
                              color: '#555'
                            }}
                          >
                            Feedback: {res.feedbackSindico}
                          </span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'forum' && (
          <div className="forum">
            <section className="section">
              <h2>💬 Fórum de moradores</h2>
              <p
                style={{
                  fontSize: '14px',
                  color: '#555',
                  marginBottom: '16px'
                }}
              >
                Espaço para registrar reclamações, sugestões ou observações
                sobre o condomínio. As mensagens são visualizadas pelo síndico.
              </p>

              {msgForum && (
                <div className="alert" style={{ marginBottom: '12px' }}>
                  {msgForum}
                </div>
              )}

              <div
                className="summary-card"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  marginBottom: '24px'
                }}
              >
                <form
                  onSubmit={handleForumSubmit}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div>
                    <label className="label" htmlFor="tipo">
                      Tipo de mensagem
                    </label>
                    <select
                      id="tipo"
                      className="input"
                      value={forumForm.tipo}
                      onChange={e =>
                        handleForumChange('tipo', e.target.value)
                      }
                    >
                      <option value="reclamacao">Reclamação</option>
                      <option value="sugestao">Sugestão</option>
                      <option value="elogio">Elogio</option>
                      <option value="outro">Outro</option>
                    </select>
                  </div>

                  <div>
                    <label className="label" htmlFor="mensagem">
                      Mensagem
                    </label>
                    <textarea
                      id="mensagem"
                      className="input"
                      placeholder="Descreva sua mensagem para o síndico e administração..."
                      value={forumForm.mensagem}
                      onChange={e =>
                        handleForumChange('mensagem', e.target.value)
                      }
                    />
                  </div>

                  <button className="button" type="submit">
                    Registrar mensagem
                  </button>
                </form>
              </div>

              <h3
                style={{
                  fontSize: '16px',
                  marginBottom: '12px',
                  color: '#123f3a'
                }}
              >
                Histórico de mensagens
              </h3>

              {loadingForum && <div className="loading">Carregando...</div>}

              {!loadingForum && forumMessages.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Nenhuma mensagem registrada ainda.
                </p>
              )}

              {!loadingForum && forumMessages.length > 0 && (
                <div className="announcements-list">
                  {forumMessages.map(msg => (
                    <div
                      key={msg.id}
                      className="announcement-item priority-baixa"
                    >
                      <div className="announcement-content">
                        <h4>
                          {msg.tipo === 'reclamacao'
                            ? 'Reclamação'
                            : msg.tipo === 'sugestao'
                            ? 'Sugestão'
                            : msg.tipo === 'elogio'
                            ? 'Elogio'
                            : 'Mensagem'}
                        </h4>
                        <p
                          style={{
                            fontSize: '12px',
                            color: '#888',
                            marginBottom: '4px'
                          }}
                        >
                          {msg.criadoEm
                            ? new Date(msg.criadoEm).toLocaleString('pt-BR')
                            : ''}
                          {' • '}
                          {msg.autor}
                        </p>
                        <p>{msg.mensagem}</p>
                      </div>
                      <span className="priority-badge">💭</span>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </div>
        )}
      </main>
    </div>
  )
}