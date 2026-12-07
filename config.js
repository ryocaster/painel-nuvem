// Configuração do Painel Nuvem (Supabase + Netlify)
// -----------------------------------------------------------
// ONDE PEGAR OS VALORES (Supabase, projeto novo):
// 1. Crie um projeto em https://supabase.com
// 2. Rode o arquivo supabase.sql no SQL Editor do Supabase
// 3. No dashboard, dentro do projeto: Settings (engrenagem, canto
//    inferior esquerdo) > API Keys
//    - Project URL: no topo da página, ex. https://abcd1234.supabase.co
//    - Publishable key: aba "Publishable and secret API keys",
//      começa com sb_publishable_... — ESSA é a chave pública
//      nova. Projetos criados a partir de nov/2025 NÃO têm mais
//      a chave antiga "anon" (JWT eyJ...). Não use a Secret key
//      (sb_secret_...) aqui: ela é só para servidor, nunca no
//      navegador.
// 4. Cole abaixo, substituindo os valores "COLE_AQUI"
// 5. Faça deploy desta pasta INTEIRA na Netlify (veja README.md)
//    — config.js precisa estar na MESMA pasta que operador.html
//    e renderer.html, senão o painel não encontra os valores.
//
// MODO DEMO: se SUPABASE_URL ou a chave continuarem com
// "COLE_AQUI" (ou vazios), o painel funciona em modo demo:
// operador + renderer no mesmo navegador, via localStorage +
// BroadcastChannel. Não persiste entre navegadores e não usa
// a nuvem. O operador mostra o aviso "MODO DEMO".
window.PAINEL_CONFIG = {
  SUPABASE_URL: "https://hsopneudwfocbcbbjmpu.supabase.co",
  // Chave pública nova (recomendada). Cole aqui o valor que
  // começa com sb_publishable_...
  SUPABASE_PUBLISHABLE_KEY: "sb_publishable_5GKc-bzId35-uZEwGdQMPw_CyEQt36F",
  // Compatibilidade: se o seu projeto ainda tem a chave antiga
  // "anon" (JWT eyJ...), pode colar aqui que também funciona.
  // Deixe "COLE_AQUI" se já preencheu a publishable acima.
  SUPABASE_ANON_KEY: "COLE_AQUI",
  // Token simples do operador. Ele é conferido só no navegador
  // (não é proteção real de servidor). A proteção real deve ser
  // feita com Supabase Auth / RLS no futuro — veja o README.
  // Deixe vazio para não pedir token, ou defina uma senha e
  // passe ?token=ESSA_SENHA no link do operador.
  OPERATOR_TOKEN: "",
  DEFAULT_SESSION: "estudio1"
};
