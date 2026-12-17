// Cliente de dados da vitrine estática. Sem servidor próprio:
// leitura vem de JSON em /data, gravação de formulários vai para o Firestore (REST) e avisa por EmailJS.
// Configuração por variáveis de ambiente (VITE_*), nunca no código.
const env = import.meta.env || {};
const cfg = {
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  apiKey: env.VITE_FIREBASE_API_KEY,
  emailjs: {
    serviceId: env.VITE_EMAILJS_SERVICE_ID,
    templateId: env.VITE_EMAILJS_TEMPLATE_ID,
    publicKey: env.VITE_EMAILJS_PUBLIC_KEY,
  },
};

const indisponivel = (nome) => () =>
  Promise.reject(Object.assign(new Error(`${nome} indisponível na versão estática do site.`), { status: 501 }));

const COLECOES = { EventData: 'leads_experience' };
const colecaoDe = (entidade) =>
  COLECOES[entidade] || `experience_${entidade.replace(/([a-z])([A-Z])/g, '$1_$2').toLowerCase()}`;

const valor = (v) => {
  if (typeof v === 'boolean') return { booleanValue: v };
  if (typeof v === 'number') return Number.isInteger(v) ? { integerValue: String(v) } : { doubleValue: v };
  if (v instanceof Date) return { timestampValue: v.toISOString() };
  if (v !== null && typeof v === 'object') return { stringValue: JSON.stringify(v) };
  return { stringValue: String(v) };
};
const campos = (o) =>
  Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null).map(([k, v]) => [k, valor(v)]));

const gravar = async (entidade, dados) => {
  if (!cfg.projectId || !cfg.apiKey) throw new Error('Firestore não configurado.');
  const url = `https://firestore.googleapis.com/v1/projects/${encodeURIComponent(cfg.projectId)}/databases/(default)/documents/${colecaoDe(entidade)}?key=${encodeURIComponent(cfg.apiKey)}`;
  const r = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: campos({ ...dados, criadoEm: new Date(), origem: 'site-experience' }) }),
  });
  if (!r.ok) throw new Error(`Firestore ${r.status}`);
  return { ...dados };
};

const avisarPorEmail = (dados) => {
  const e = cfg.emailjs;
  if (!e.serviceId || !e.templateId || !e.publicKey) return;
  // keepalive: o formulário navega para /Obrigado logo após enviar; sem isso o navegador aborta o aviso por e-mail
  fetch('https://api.emailjs.com/api/v1.0/email/send', {
    method: 'POST',
    keepalive: true,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      service_id: e.serviceId,
      template_id: e.templateId,
      user_id: e.publicKey,
      template_params: {
        nome: dados.nome || dados.name || dados.client_name || '',
        email: dados.client_email || dados.email || '',
        from_email: dados.client_email || dados.email || '',
        reply_to: dados.client_email || dados.email || '',
        whatsapp: dados.whatsapp || dados.telefone || dados.client_phone || '',
        evento: dados.tipo_evento || dados.evento || 'Toca Experience (site)',
        mensagem: dados.mensagem || dados.message || '',
        detalhes: JSON.stringify(dados),
      },
    }),
  }).catch(() => {});
};

const ordenar = (lista, campo) => {
  if (!campo) return lista;
  const desc = campo.startsWith('-');
  const chave = desc ? campo.slice(1) : campo;
  return [...lista].sort((a, b) => (a[chave] > b[chave] ? 1 : a[chave] < b[chave] ? -1 : 0) * (desc ? -1 : 1));
};

const lerJson = async (entidade) => {
  try {
    const r = await fetch(`/data/${entidade}.json`, { headers: { Accept: 'application/json' } });
    if (!r.ok || !(r.headers.get('content-type') || '').includes('json')) return [];
    const j = await r.json();
    return Array.isArray(j) ? j : [];
  } catch {
    return [];
  }
};

const entidade = (nome) => ({
  list: async (ordem, limite) => {
    const l = ordenar(await lerJson(nome), ordem);
    return limite ? l.slice(0, limite) : l;
  },
  filter: async (criterio = {}, ordem, limite) => {
    const l = ordenar(
      (await lerJson(nome)).filter((i) => Object.entries(criterio).every(([k, v]) => i[k] === v)),
      ordem,
    );
    return limite ? l.slice(0, limite) : l;
  },
  get: async (id) => (await lerJson(nome)).find((i) => i.id === id) || null,
  create: async (dados) => {
    const salvo = await gravar(nome, dados);
    if (nome === 'EventData') avisarPorEmail(dados);
    return salvo;
  },
  bulkCreate: indisponivel('Gravação em lote'),
  update: indisponivel('Edição'),
  delete: indisponivel('Exclusão'),
});

const entities = new Proxy({}, { get: (alvo, nome) => (typeof nome === 'string' ? (alvo[nome] ||= entidade(nome)) : undefined) });

const integrations = {
  Core: new Proxy({}, { get: (_, nome) => (typeof nome === 'string' ? indisponivel(nome) : undefined) }),
};

const auth = {
  me: () => Promise.reject(Object.assign(new Error('Sem login nesta versão do site.'), { status: 401 })),
  logout: () => {},
  redirectToLogin: () => {},
  isAuthenticated: () => Promise.resolve(false),
};

export const dataClient = { entities, integrations, auth, appLogs: { logUserInApp: () => Promise.resolve() } };
