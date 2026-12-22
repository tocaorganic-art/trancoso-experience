# Trancoso Experience: Regras de Trabalho (ordem do Tony, 01/10/2026; atualizado em 14/12/2026)

## Execução autônoma, com publicação travada
- Execute sozinho: análise → código → testes → branch → PR em rascunho. NÃO pare no meio para pedir confirmação dessas etapas.
- Merge e deploy só com o "aprovado" explícito do Tony, item por item.
- Avise o Tony quando: (1) a tarefa estiver pronta para aprovar; ou (2) houver bloqueio que só ele pode decidir (permissão/role, segredo a gerar, escolha de arquitetura, mudança de escopo).

## Divisão de deploy (inegociável)
- O site roda no Firebase Hosting: projeto `toca-eventos`, site `toca-experience-site`, alvo `experience`. O Publish do Base44 não publica mais este site.
- Deploy automático (escolha do Tony, 22/12/2026): cada merge no `main` publica sozinho pelo GitHub Actions (`.github/workflows/deploy-firebase.yml`), só `hosting:experience`. Você não roda deploy à mão; o deploy manual de `docs/deploy-firebase.md` fica como plano B do Tony.
- Nunca publique `firestore.rules` a partir deste repositório sem conferir com o do `tocafriends-ano-novo`: os dois usam o mesmo projeto e cada um só conhece as próprias coleções.

## Build e variáveis
- Gerenciador: `npm` (`npm ci`, `npm run lint`, `npm run build`).
- O build precisa de `.env.local` (ignorado pelo git) com `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_API_KEY`, `VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID` e `VITE_EMAILJS_PUBLIC_KEY`.
- Sem as duas do Firebase o build termina sem erro, mas os formulários não gravam. Confira antes do deploy.

## Padrões de código
- Sempre branch novo por tarefa + pull request. Nunca commitar direto na main.
- Nunca hardcodar chave, token ou credencial no código. Valores `VITE_*` vão para o bundle público: nunca coloque segredo neles.
- Alterações em base44/entities/*.jsonc: mínimas e específicas. Nunca apagar arquivos ou schemas que não entendeu.
- Antes de qualquer alteração, confirme que base44/functions/*/entry.ts e src/lib/* continuam presentes. Se algo estiver ausente, pare e relate.
- Asaas é o gateway oficial de pagamentos do ecossistema. Sinalize referências a outros gateways (Mercado Pago, Stripe) sem remover sem autorização.
- Não invente dados, resultados ou métricas. Diferencie sempre: fato confirmado vs. hipótese vs. pendente.

## Relatório final
Sempre reporte: o que foi feito, o que está pronto para aprovar e o que o Tony precisa mergear e publicar no Firebase.
