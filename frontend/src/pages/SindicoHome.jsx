import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  apiGetReservasSindico,
  apiAtualizarReservaStatus,
  apiGetAreas,
  apiCriarArea,
  apiCriarAviso,
  apiCriarSindico,
  apiGetForum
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

export default function SindicoHome() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('reservas')

  const [reservas, setReservas] = useState([])
  const [loadingReservas, setLoadingReservas] = useState(false)

  const [areas, setAreas] = useState([])
  const [newArea, setNewArea] = useState({
    nome: '',
    descricao: '',
    emoji: '🏢'
  })

  const [newAviso, setNewAviso] = useState({
    titulo: '',
    mensagem: ''
  })
  const [avisosMsg, setAvisosMsg] = useState('')

  const [newSindico, setNewSindico] = useState({
    nome: '',
    cpf: '',
    email: '',
    telefone: '',
    senha: ''
  })

  const [forumMessages, setForumMessages] = useState([])
  const [loadingForum, setLoadingForum] = useState(false)

  const [msgGeral, setMsgGeral] = useState('')

  useEffect(() => {
    const stored = localStorage.getItem('userData')
    if (!stored) {
      navigate('/login')
      return
    }

    const parsed = JSON.parse(stored)
    if (parsed.tipoUsuario !== 'sindico') {
      navigate('/login')
      return
    }

    setUser(parsed)
    carregarDados(parsed)
  }, [navigate])

  async function carregarDados(u) {
    await Promise.all([
      carregarReservas(u),
      carregarAreas(u),
      carregarForum(u)
    ])
  }

  async function carregarReservas(u) {
    setLoadingReservas(true)
    try {
      const data = await apiGetReservasSindico(u.condominio)
      setReservas(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar reservas do condomínio', err)
    } finally {
      setLoadingReservas(false)
    }
  }

  async function carregarAreas(u) {
    try {
      const data = await apiGetAreas(u.condominio)
      setAreas(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar áreas', err)
    }
  }

  async function carregarForum(u) {
    setLoadingForum(true)
    try {
      const data = await apiGetForum(u.condominio)
      setForumMessages(Array.isArray(data) ? data : [])
    } catch (err) {
      console.error('Erro ao carregar mensagens do fórum', err)
    } finally {
      setLoadingForum(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('userData')
    navigate('/login')
  }

  const getFirstName = (fullName) => {
    if (!fullName) return ''
    return fullName.split(' ')[0]
  }

  async function decidirReserva(reserva, status) {
    setMsgGeral('')
    try {
      const feedback = status === STATUS.APROVADA
        ? 'Reserva aprovada pelo síndico.'
        : 'Reserva recusada pelo síndico.'

      const atualizada = await apiAtualizarReservaStatus(reserva.id, status, feedback)

      setReservas(prev =>
        prev.map(r => (r.id === reserva.id ? atualizada : r))
      )

      setMsgGeral(`Reserva ${labelStatus(status).toLowerCase()} com sucesso.`)
    } catch (err) {
      console.error('Erro ao atualizar reserva', err)
      setMsgGeral('Erro ao atualizar reserva.')
    }
  }

  async function handleCriarArea(e) {
    e.preventDefault()
    if (!newArea.nome.trim()) return

    try {
      const criada = await apiCriarArea({
        condominio: user.condominio,
        nome: newArea.nome.trim(),
        descricao: newArea.descricao.trim(),
        emoji: newArea.emoji || '🏢'
      })

      setAreas(prev => [...prev, criada])
      setNewArea({ nome: '', descricao: '', emoji: '🏢' })
      setMsgGeral('Área de reserva criada com sucesso.')
    } catch (err) {
      console.error('Erro ao criar área', err)
      setMsgGeral('Erro ao criar área.')
    }
  }

  async function handleCriarAviso(e) {
    e.preventDefault()
    setAvisosMsg('')

    if (!newAviso.titulo.trim() || !newAviso.mensagem.trim()) {
      setAvisosMsg('Preencha título e mensagem.')
      return
    }

    try {
      await apiCriarAviso({
        condominio: user.condominio,
        titulo: newAviso.titulo.trim(),
        mensagem: newAviso.mensagem.trim(),
        criadoPor: user.nome
      })

      setNewAviso({ titulo: '', mensagem: '' })
      setAvisosMsg('Aviso publicado para os moradores.')
    } catch (err) {
      console.error('Erro ao criar aviso', err)
      setAvisosMsg('Erro ao criar aviso.')
    }
  }

  async function handleCriarSindico(e) {
    e.preventDefault()
    setMsgGeral('')

    if (!newSindico.email.trim() || !newSindico.senha.trim()) {
      setMsgGeral('E-mail e senha são obrigatórios para o novo síndico.')
      return
    }

    try {
      await apiCriarSindico({
        nome: newSindico.nome.trim(),
        cpf: newSindico.cpf.trim(),
        email: newSindico.email.trim(),
        telefone: newSindico.telefone.trim(),
        condominio: user.condominio,
        senha: newSindico.senha
      })

      setNewSindico({
        nome: '',
        cpf: '',
        email: '',
        telefone: '',
        senha: ''
      })
      setMsgGeral('Novo síndico cadastrado com sucesso.')
    } catch (err) {
      console.error('Erro ao criar síndico', err)
      setMsgGeral('Erro ao criar síndico.')
    }
  }

  if (!user) {
    return (
      <div className="container-home">
        <div className="loading">Carregando...</div>
      </div>
    )
  }

  const condoName = user.condominio || 'Condomínio'

  const reservasPendentes = reservas.filter(r => r.status === STATUS.PENDENTE)

  return (
    <div className="container-home">
      <header className="header-home">
        <div className="header-content">
          <div className="user-info">
            <h1>Olá, {getFirstName(user.nome)}!</h1>
            <p>{condoName} • Painel do Síndico</p>
          </div>
          <button className="logout-btn" onClick={handleLogout}>
            Sair
          </button>
        </div>
      </header>

      <nav className="nav-tabs">
        <button
          className={`tab ${activeTab === 'reservas' ? 'active' : ''}`}
          onClick={() => setActiveTab('reservas')}
        >
          📅 Reservas
        </button>
        <button
          className={`tab ${activeTab === 'forum' ? 'active' : ''}`}
          onClick={() => setActiveTab('forum')}
        >
          💬 Fórum / Ocorrências
        </button>
        <button
          className={`tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          ⚙️ Administração
        </button>
      </nav>

      <main className="main-content">
        {msgGeral && (
          <div className="alert" style={{ marginBottom: '16px' }}>
            {msgGeral}
          </div>
        )}

        {activeTab === 'reservas' && (
          <div className="dashboard">
            <section className="section">
              <h2>📌 Reservas pendentes</h2>

              {loadingReservas && (
                <div className="loading">Carregando reservas...</div>
              )}

              {!loadingReservas && reservasPendentes.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Não há reservas pendentes no momento.
                </p>
              )}

              {!loadingReservas && reservasPendentes.length > 0 && (
                <div className="expenses-list">
                  {reservasPendentes.map(res => (
                    <div key={res.id} className="expense-item">
                      <div className="expense-info">
                        <h4>{res.areaNome || 'Área'}</h4>
                        <p>
                          {res.moradorNome} • {res.unidade}
                        </p>
                        <p>
                          Data: {res.data} • Horário: {res.horario}
                        </p>
                      </div>
                      <div className="expense-details">
                        <button
                          className="button"
                          style={{ marginBottom: '8px' }}
                          type="button"
                          onClick={() => decidirReserva(res, STATUS.APROVADA)}
                        >
                          Aprovar
                        </button>
                        <button
                          className="button"
                          type="button"
                          style={{
                            backgroundColor: '#ff6b6b',
                            marginTop: '4px'
                          }}
                          onClick={() => decidirReserva(res, STATUS.RECUSADA)}
                        >
                          Recusar
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            <section className="section">
              <h2>📋 Todas as reservas</h2>
              {reservas.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Nenhuma reserva registrada ainda.
                </p>
              )}

              {reservas.length > 0 && (
                <div className="expenses-list">
                  {reservas.map(res => (
                    <div key={res.id} className="expense-item">
                      <div className="expense-info">
                        <h4>{res.areaNome || 'Área'}</h4>
                        <p>
                          {res.moradorNome} • {res.unidade}
                        </p>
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
              <h2>💬 Ocorrências e Mensagens</h2>
              <button className="button" style={{marginBottom:'16px', width:'auto'}} onClick={() => carregarForum(user)}>
                Atualizar Lista
              </button>

              {loadingForum && <div className="loading">Carregando mensagens...</div>}

              {!loadingForum && forumMessages.length === 0 && (
                <p style={{ fontSize: '14px', color: '#666' }}>
                  Nenhuma mensagem registrada pelos moradores.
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
                          <strong>{msg.autor}</strong> ({msg.unidade})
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

        {activeTab === 'admin' && (
          <div className="services">
            {/* Áreas */}
            <section className="section">
              <h2>🏢 Áreas de reserva</h2>
              <div className="services-grid" style={{ marginBottom: '16px' }}>
                {areas.map(area => (
                  <div key={area.id} className="service-card">
                    <span className="service-icon">
                      {area.emoji || '🏢'}
                    </span>
                    <span className="service-name">{area.nome}</span>
                    <span className="service-desc">
                      {area.descricao || 'Área comum do condomínio'}
                    </span>
                  </div>
                ))}
                {areas.length === 0 && (
                  <p style={{ fontSize: '14px', color: '#666' }}>
                    Nenhuma área cadastrada ainda.
                  </p>
                )}
              </div>

              <div
                className="summary-card"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch'
                }}
              >
                <h3
                  style={{
                    fontSize: '16px',
                    marginBottom: '8px',
                    color: '#123f3a'
                  }}
                >
                  Cadastrar nova área
                </h3>
                <form
                  onSubmit={handleCriarArea}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div>
                    <label className="label" htmlFor="nomeArea">
                      Nome da área
                    </label>
                    <input
                      id="nomeArea"
                      className="input"
                      value={newArea.nome}
                      onChange={e =>
                        setNewArea(prev => ({
                          ...prev,
                          nome: e.target.value
                        }))
                      }
                      placeholder="Ex.: Piscina, Salão de Festas..."
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="descArea">
                      Descrição
                    </label>
                    <input
                      id="descArea"
                      className="input"
                      value={newArea.descricao}
                      onChange={e =>
                        setNewArea(prev => ({
                          ...prev,
                          descricao: e.target.value
                        }))
                      }
                      placeholder="Breve descrição da área"
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="emojiArea">
                      Emoji
                    </label>
                    <input
                      id="emojiArea"
                      className="input"
                      value={newArea.emoji}
                      onChange={e =>
                        setNewArea(prev => ({
                          ...prev,
                          emoji: e.target.value
                        }))
                      }
                      placeholder="🏊, 🎉, 🍖..."
                    />
                  </div>
                  <button className="button" type="submit">
                    Salvar área
                  </button>
                </form>
              </div>
            </section>

            {/* Avisos */}
            <section className="section">
              <h2>📢 Avisos para moradores</h2>

              {avisosMsg && (
                <div className="alert" style={{ marginBottom: '12px' }}>
                  {avisosMsg}
                </div>
              )}

              <div
                className="summary-card"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch'
                }}
              >
                <form
                  onSubmit={handleCriarAviso}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div>
                    <label className="label" htmlFor="tituloAviso">
                      Título
                    </label>
                    <input
                      id="tituloAviso"
                      className="input"
                      value={newAviso.titulo}
                      onChange={e =>
                        setNewAviso(prev => ({
                          ...prev,
                          titulo: e.target.value
                        }))
                      }
                      placeholder="Ex.: Manutenção da piscina"
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="mensagemAviso">
                      Mensagem
                    </label>
                    <textarea
                      id="mensagemAviso"
                      className="input"
                      value={newAviso.mensagem}
                      onChange={e =>
                        setNewAviso(prev => ({
                          ...prev,
                          mensagem: e.target.value
                        }))
                      }
                      placeholder="Detalhes do aviso para os moradores..."
                    />
                  </div>
                  <button className="button" type="submit">
                    Publicar aviso
                  </button>
                </form>
              </div>
            </section>

            {/* Síndicos */}
            <section className="section">
              <h2>👤 Cadastrar novo síndico</h2>

              <div
                className="summary-card"
                style={{
                  flexDirection: 'column',
                  alignItems: 'stretch'
                }}
              >
                <form
                  onSubmit={handleCriarSindico}
                  style={{ display: 'grid', gap: '12px' }}
                >
                  <div>
                    <label className="label" htmlFor="nomeSindico">
                      Nome completo
                    </label>
                    <input
                      id="nomeSindico"
                      className="input"
                      value={newSindico.nome}
                      onChange={e =>
                        setNewSindico(prev => ({
                          ...prev,
                          nome: e.target.value
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="cpfSindico">
                      CPF
                    </label>
                    <input
                      id="cpfSindico"
                      className="input"
                      value={newSindico.cpf}
                      onChange={e =>
                        setNewSindico(prev => ({
                          ...prev,
                          cpf: e.target.value
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="emailSindico">
                      E-mail
                    </label>
                    <input
                      id="emailSindico"
                      className="input"
                      type="email"
                      value={newSindico.email}
                      onChange={e =>
                        setNewSindico(prev => ({
                          ...prev,
                          email: e.target.value
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="telSindico">
                      Telefone
                    </label>
                    <input
                      id="telSindico"
                      className="input"
                      value={newSindico.telefone}
                      onChange={e =>
                        setNewSindico(prev => ({
                          ...prev,
                          telefone: e.target.value
                        }))
                      }
                    />
                  </div>
                  <div>
                    <label className="label" htmlFor="senhaSindico">
                      Senha
                    </label>
                    <input
                      id="senhaSindico"
                      className="input"
                      type="password"
                      value={newSindico.senha}
                      onChange={e =>
                        setNewSindico(prev => ({
                          ...prev,
                          senha: e.target.value
                        }))
                      }
                    />
                  </div>
                  <button className="button" type="submit">
                    Cadastrar síndico
                  </button>
                </form>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}