# Roadmap do GESTOQUE

Fonte: `docs/especificacao/FECHAMENTO_DA_REVISÃO_ARQUITETURAL_DOC001_a_DOC042` (itens 43, 49 e 57). A ordem das etapas é a recomendada pelo próprio Fechamento; nada aqui acrescenta arquitetura nova.

Situação atual: arquitetura conceitual consolidada, **aprovada para consolidação de especificação, não para implementação imediata**. O aplicativo está em branco.

## Etapa 0 — Acervo documental

- [x] Guardar DOC-001 a DOC-042, o Fechamento e as duas Regras em `docs/especificacao/`
- [ ] Receber o DOC-037 (não enviado) — aguarda o responsável do projeto
- [ ] Definir a fonte oficial de notificações (DOC-030 ou DOC-035) e de busca/filtros (DOC-031 ou DOC-036) — aguarda o responsável do projeto

## Etapa 1 — Consolidação das matrizes (gate antes de implementar)

- [ ] M-01 — Entidades e Domínios
- [ ] M-02 — Autoridade, Perfil, Permissão e Escopo (inclui a Regra de escopo do solicitante)
- [ ] M-03 — Estados e Transições (pedido, item, financeiro, estoque, autorização)
- [ ] M-05 — Regras de Negócio (fonte única; inclui a Regra de responsabilidade financeira por associado)
- [ ] M-06 — Requisitos (requisito ↔ regra ↔ domínio ↔ teste)
- [ ] M-04 — Eventos, e integrações
- [ ] M-07 — Rastreabilidade
- [ ] M-08 — Pendências e M-10 — Decisões
- [ ] M-09 — Riscos

## Etapa 2 — Fechamento da Arquitetura V1.0

- [ ] Fechar a Arquitetura V1.0
- [ ] Congelar formalmente os elementos G0 (Root, multi-tenancy, isolamento, autorização, auditoria, break-glass, governança, controle de mudança)

## Etapa 3 — Especificação

- [ ] Especificação funcional, módulo a módulo
- [ ] Especificação técnica somente do necessário

## Etapa 4 — Implementação controlada

- [ ] Implementar por módulo, somente depois de o módulo estar especificado: controlada → incremental → testável → homologável → auditável
- [ ] Homologar (UAT proporcional a risco e impacto; na dúvida, pedir confirmação)
- [ ] Liberar

## Pendências que bloqueiam decisões (não resolver por hipótese)

Decisões do responsável do projeto; nenhuma deve ser inventada.

- **Governança:** dupla autorização, procedimento break-glass, retenção de auditoria, critérios de congelamento
- **Usuários:** catálogo de perfis, permissões, escopos, usuário em vários Tenants, delegações
- **Financeiro:** unidade da obrigação (por item, por associado no pedido, ou conta derivada), reconhecimento de receita, vencimento, juros, créditos, estornos, devoluções, pagamento parcial, validação de pagamento
- **Comercial:** fonte do preço, promoções, descontos, momento de fixação do preço
- **Estoque:** reserva/comprometimento, momento da baixa, estoque negativo, devoluções, perdas, danos, localização, variações, lotes
- **Custo (Custo Médio já confirmado):** gatilhos de atualização, precisão, arredondamento, perdas, doações, devoluções
- **Integrações:** sistemas externos, contratos, autenticação, frequência, eventos, reconciliação, contingência
- **Recuperação:** RPO, RTO, retenção, periodicidade, estratégia de backup, testes
- **Técnicas:** tecnologia, banco de dados, API, provedor, infraestrutura, mecanismo de autenticação, de idempotência e de reserva de estoque
