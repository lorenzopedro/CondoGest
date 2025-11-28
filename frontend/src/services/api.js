const API_URL = import.meta.env.VITE_API_URL

if (!API_URL) {
  throw new Error('VITE_API_URL não configurada. Defina VITE_API_URL no arquivo .env.')
}

async function handleResponse(res) {
  const text = await res.text()

  if (res.ok) {
    return text ? JSON.parse(text) : null
  }

  try {
    const json = text ? JSON.parse(text) : null
    if (json?.message) {
      throw new Error(json.message)
    }
  } catch {
  }

  throw new Error(text || 'Erro ao comunicar com a API')
}

export async function apiLogin(email, senha) {
  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, senha })
  })

  return handleResponse(res)
}

export async function apiRegisterMorador(form) {
  const body = {
    nome: form.nomeCompleto,
    cpf: form.cpf,
    email: form.email,
    telefone: form.telefone,
    condominio: form.nomeCondominio,      
    bloco: form.bloco,
    apartamento: form.apartamento,
    temVeiculo: !!form.veiculoPlaca,
    placaVeiculo: form.veiculoPlaca || null,
    modeloVeiculo: form.veiculoModelo || null,
    ativo: true
  }

  const senha = form.password

  const res = await fetch(`${API_URL}/api/morador?senha=${encodeURIComponent(senha)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body)
  })

  return handleResponse(res)
}


function mapCargoToTipo(cargo) {
  switch (cargo) {
    case 'zelador':
      return 2
    default:
      return 3
  }
}

export async function apiRegisterFuncionario(form) {
  const body = {
    nome: form.nomeCompleto,
    cpf: form.cpf,
    email: form.email,
    telefone: form.telefone,
    condominio: form.nomeCondominio,      
    tipo: mapCargoToTipo(form.cargo),
    dataAdmissao: form.dataAdmissao
      ? new Date(form.dataAdmissao).toISOString()
      : new Date().toISOString(),
    ativo: true
  }

  const senha = form.password

  const res = await fetch(`${API_URL}/api/funcionario?senha=${encodeURIComponent(senha)}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(body)
  })

  return handleResponse(res)
}


export async function apiGetAreas(condominio) {
  const url = new URL(`${API_URL}/api/area`)
  if (condominio) {
    url.searchParams.set('condominio', condominio)
  }
  const res = await fetch(url.toString())
  return handleResponse(res)
}

export async function apiCriarArea(payload) {
  const res = await fetch(`${API_URL}/api/area`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}


export async function apiGetReservasSindico(condominio) {
  const url = new URL(`${API_URL}/api/reserva`)
  if (condominio) {
    url.searchParams.set('condominio', condominio)
  }
  const res = await fetch(url.toString())
  return handleResponse(res)
}

export async function apiGetReservasMorador(moradorEmail) {
  const res = await fetch(`${API_URL}/api/reserva/morador/${encodeURIComponent(moradorEmail)}`)
  return handleResponse(res)
}

export async function apiCriarReserva(payload) {
  const res = await fetch(`${API_URL}/api/reserva`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}

export async function apiAtualizarReservaStatus(id, status, feedbackSindico) {
  const res = await fetch(`${API_URL}/api/reserva/${encodeURIComponent(id)}/status`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ status, feedbackSindico })
  })
  return handleResponse(res)
}


export async function apiGetAvisos(condominio) {
  const url = new URL(`${API_URL}/api/aviso`)
  if (condominio) {
    url.searchParams.set('condominio', condominio)
  }
  const res = await fetch(url.toString())
  return handleResponse(res)
}

export async function apiCriarAviso(payload) {
  const res = await fetch(`${API_URL}/api/aviso`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}


export async function apiCriarSindico(payload) {
  const res = await fetch(`${API_URL}/api/funcionario/sindico`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}

// Métodos para o Fórum
export async function apiGetForum(condominio) {
  const url = new URL(`${API_URL}/api/forum`)
  if (condominio) {
    url.searchParams.set('condominio', condominio)
  }
  const res = await fetch(url.toString())
  return handleResponse(res)
}

export async function apiCriarForumMessage(payload) {
  const res = await fetch(`${API_URL}/api/forum`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  })
  return handleResponse(res)
}