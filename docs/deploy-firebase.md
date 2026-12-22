# Deploy no Firebase Hosting (tocaexperience.com.br)

Projeto `toca-eventos`, site `toca-experience-site`, alvo `experience` (gravado em `.firebaserc`). Plano Spark, sem cartão.

O Publish do Base44 não publica mais este site.

## Deploy automático (GitHub Actions)
Desde 22/12/2026, cada merge no `main` publica sozinho pelo workflow `.github/workflows/deploy-firebase.yml`: `npm ci`, `npm run build`, testes, conferência do bundle, `firebase deploy --only hosting:experience --project toca-eventos` e conferência no ar de `/EventosAnoNovo`. Também dá para rodar à mão em Actions > Deploy Firebase (Toca Experience) > Run workflow.

Segredos do repositório (Settings > Secrets and variables > Actions), colados pelo Tony uma única vez:
1. `FIREBASE_SERVICE_ACCOUNT_TOCA_EVENTOS`: JSON da conta de serviço do projeto `toca-eventos` com o papel Administrador do Firebase Hosting.
2. `ENV_LOCAL`: o conteúdo inteiro do `.env.local` (as variáveis da tabela abaixo).

Sem os dois, o workflow para antes do build e nada é publicado. O workflow nunca publica regras do Firestore. Custo: GitHub Actions grátis em repositório público e Firebase no plano Spark.

O passo a passo manual abaixo continua valendo como plano B, rodado pelo Tony.

## O que o `firebase.json` faz
1. Publica a pasta `dist` (saída do `npm run build`, que já roda o prerender de head por rota).
2. URLs sem `.html` e sem barra final (`cleanUrls`, `trailingSlash: false`).
3. Cache longo em `/assets/**`, um dia para imagens e fontes, `no-cache` para HTML e `/sw.js`.
4. Cabeçalhos `nosniff`, `Referrer-Policy` e `X-Frame-Options: SAMEORIGIN`.

## Variáveis do build
Ficam em `.env.local`, na raiz do repositório. O arquivo é ignorado pelo git e nunca deve ser commitado.

| Variável | Para quê | Sem ela |
|---|---|---|
| `VITE_FIREBASE_PROJECT_ID` | gravar pedidos no Firestore (`toca-eventos`) | nenhum formulário grava |
| `VITE_FIREBASE_API_KEY` | chave web do projeto | nenhum formulário grava |
| `VITE_EMAILJS_SERVICE_ID` | aviso por e-mail | sem aviso |
| `VITE_EMAILJS_TEMPLATE_ID` | aviso por e-mail | sem aviso |
| `VITE_EMAILJS_PUBLIC_KEY` | aviso por e-mail | sem aviso |
| `VITE_GADS_CONVERSAO_WHATSAPP` | opcional: troca o rótulo da conversão do clique no WhatsApp (padrão no código: ação "Clique no WhatsApp do site") | usa o padrão do código |
| `VITE_GADS_CONVERSAO_LEAD` | conversão do Google Ads na página /Obrigado, formato `AW-17589027735/rótulo` | GA4 e Pixel medem, Google Ads não recebe |

**O build não falha se faltarem.** Confira o arquivo antes de publicar. Esses valores vão para o bundle público, então não são segredos; não coloque segredo em variável `VITE_*`.

As variáveis `VITE_BASE44_*` e `BASE44_LEGACY_SDK_IMPORTS` não são mais necessárias: o código não importa o SDK do Base44.

## Passo a passo (PowerShell, na pasta deste repositório)
1. Atualizar a `main`.
```powershell
git pull
```
2. Instalar dependências.
```powershell
npm ci
```
3. Gerar o site. Termina com "prerender-head: ... rotas geradas".
```powershell
npm run build
```
4. Entrar no Firebase, se o comando seguinte pedir.
```powershell
npx firebase-tools login
```
5. Prévia (não é o canal live). Imprime uma "Channel URL" válida por 7 dias.
```powershell
npx firebase-tools hosting:channel:deploy preview --only experience --project toca-eventos
```
6. Abrir a URL da prévia e conferir home, páginas internas e formulários.
7. Só depois de aprovado, publicar. Termina com "Deploy complete!".
```powershell
npx firebase-tools deploy --only hosting:experience --project toca-eventos
```
8. Conferir no site publicado, pelo conteúdo do bundle, que a mudança entrou. HTTP 200 sozinho não prova.

Se algum comando mostrar "upgrade", "Blaze" ou pedir cartão, pare e não confirme.

## Regras do Firestore: cuidado
Este repositório e o `tocafriends-ano-novo` usam o mesmo projeto `toca-eventos`, e cada `firestore.rules` só libera as próprias coleções. Um `deploy --only firestore:rules` a partir de um deles substitui as regras do outro. Não publique regras sem antes unir os dois arquivos. Use sempre `--only hosting:experience`.
