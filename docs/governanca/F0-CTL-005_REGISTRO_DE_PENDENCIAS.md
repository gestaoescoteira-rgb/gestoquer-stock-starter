# F0.3 — Registro de Pendências e Validações

**Projeto:** GESTOQUE  
**Identificador:** F0-CTL-005  
**Versão:** 1.0  
**Status:** Publicado — registro inicial  
**Escopo:** questões ainda não definidas, especificações complementares e validações necessárias para avançar com segurança.

## 1. Finalidade

Este registro centraliza pendências já identificadas na documentação oficial e no Roadmap Mestre. Não resolve pendências, não escolhe tecnologias e não cria regras por inferência. Cada item deve ser encerrado por decisão explícita, validação documentada ou especificação aprovada, conforme sua natureza.

## 2. Classificação

- **C — Confirmado:** decisão estabelecida.
- **A — Arquitetural consolidado:** princípio estabelecido, com detalhe de implementação ainda aberto.
- **P — Pendente:** exige definição antes da etapa indicada.
- **V — Validação:** exige validação específica antes de se tornar regra definitiva.

Este registro utiliza **Pendente** e **Validação** como estados de acompanhamento; não altera a classificação oficial C/A/P/E do fechamento arquitetural.

## 3. Pendências de governança e fundação

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-001 | Procedimento operacional Break-Glass | Pendente | F1 | Definir acionamento, autorização, duração, escopo, encerramento e auditoria; não presumir mecanismo. |
| PEN-002 | Dupla autorização / mecanismo de aprovação para ações críticas | Pendente | F1 e conforme aplicação | Definir quando se aplica, autoridades e evidências. |
| PEN-003 | Retenção e proteção da auditoria | Pendente | F1 / governança | Definir política de retenção e requisitos de integridade. |
| PEN-004 | Critérios formais de congelamento e descongelamento | Pendente | F0 | Formalizar critérios e autoridade para alteração de elementos protegidos. |
| PEN-005 | Zonas de governança G0 a G4 | Pendente | F0 | Formalizar classificação, alcance, responsáveis e fluxo de mudança. |
| PEN-006 | Ambientes de desenvolvimento, homologação e produção | Pendente | F0 | Definição do responsável do projeto; não presumir configuração ou provedor. |
| PEN-007 | Processo formal de controle de mudanças | Pendente | F0 | Definir registro, avaliação de impacto, aprovação, evidência e rastreabilidade. |
| PEN-008 | Mecanismo de acompanhamento de versão e release | Pendente | Gate F0 | Definir como versões, evidências e homologações serão registradas. |

## 4. Usuários, perfis, permissões e escopos

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-009 | Catálogo definitivo de perfis | Validação | F1 | MAT-036 V0.1 ainda não está congelada. |
| PEN-010 | Matriz definitiva de permissões | Validação | F1 | Validar permissões por domínio e operação. |
| PEN-011 | Atribuição definitiva dos escopos E0–E4 | Validação | F1 | Conceitos E0–E4 consolidados; atribuição por perfil permanece pendente. |
| PEN-012 | Usuário vinculado a múltiplos Tenants | Pendente | F1 | Definir ciclo de vida e contexto ativo, sem enfraquecer isolamento. |
| PEN-013 | Delegações e responsabilidades | Pendente | F1/F2 | Definir limites, duração, revogação e rastreabilidade. |
| PEN-014 | Modelo operacional de obrigação financeira individualizada | Pendente | F2/F5 | Preservar a distinção entre solicitante, associado e responsável financeiro; estrutura definitiva precisa ser especificada. |

## 5. Domínio comercial e preços

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-015 | Fonte do preço aplicável à operação | Pendente | F3/F4 | Definir origem e regra de seleção sem alterar preços históricos. |
| PEN-016 | Promoções e descontos | Pendente | F3/F4 | Definir regras, autoridade e registro do preço efetivamente aplicado. |
| PEN-017 | Momento de fixação do preço no processo | Pendente | F4 | Definir evento de fixação e tratamento de alterações posteriores. |

## 6. Estoque, aquisição e custo

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-018 | Reserva e comprometimento de estoque | Pendente | F3/F4 | Mecanismo e momento ainda não definidos; não implementar por hipótese. |
| PEN-019 | Momento formal da baixa de estoque | Pendente | F6 | Bloqueio explicitado no Roadmap Mestre. |
| PEN-020 | Estoque negativo | Pendente | F3 | Não permitir nem proibir por regra inventada; decisão formal necessária. |
| PEN-021 | Devoluções, perdas e danos no estoque | Pendente | F3/F7 | Definir fluxos, causas, autorização e reflexos patrimoniais/econômicos. |
| PEN-022 | Localizações, variações e lotes | Pendente | F3 | Definir necessidade e granularidade da primeira versão. |
| PEN-023 | Precisão, arredondamento e gatilhos do Custo Médio | Pendente | F3 | A metodologia Custo Médio está confirmada; os parâmetros operacionais não. |
| PEN-024 | Tratamento de doações, devoluções e ajustes no custo | Pendente | F3/F7 | Especificar sem alterar a decisão central de Custo Médio. |

## 7. Financeiro e resultado econômico

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-025 | Vencimento e regras de atraso | Pendente | F5 | Não criar juros ou prazos sem decisão. |
| PEN-026 | Juros, créditos e estornos | Pendente | F5/F7 | Definir política e reflexos operacionais/financeiros. |
| PEN-027 | Comprovação e validação de pagamento | Pendente | F5 | Comprovante é evidência, não confirmação automática. |
| PEN-028 | Reconhecimento de receita | Pendente | F7 | Pagamento não equivale automaticamente a receita. |
| PEN-029 | Tratamento econômico de perdas e danos | Pendente | F7 | Bloqueio identificado no Roadmap Mestre. |
| PEN-030 | Critérios completos de resultado econômico | Pendente | F7 | Depende de receita, custo, devoluções, estornos, perdas, descontos e ajustes. |
| PEN-031 | Natureza jurídica/contábil da autorização de pagamento posterior | Validação | F6 | Não presumir operação de crédito ou efeito jurídico automático. |
| PEN-032 | Alçada, responsável, validade, limite, revogação e uso da autorização posterior | Pendente | F6 | Definição necessária antes da implementação definitiva. |

## 8. Informação, integrações e continuidade

| ID | Tema | Situação | Dependência / etapa | Observação |
|---|---|---|---|---|
| PEN-033 | Indicadores oficiais dos dashboards | Pendente | F8 | Dashboard não será fonte de verdade; indicadores devem consumir dados oficiais. |
| PEN-034 | Contratos e sistemas externos de integração | Pendente | F9 | Definir sistemas, contratos, autenticação, eventos, dados e responsabilidades. |
| PEN-035 | Frequência, reconciliação e contingência das integrações | Pendente | F9 | Idempotência é princípio consolidado; mecanismo e operação ainda serão especificados. |
| PEN-036 | RPO, RTO, retenção e estratégia de backup | Pendente | F10 | Não inventar metas; recuperação precisa ser testada e rastreável. |
| PEN-037 | Plano e evidências de testes de recuperação | Pendente | F10 | Backup não comprova capacidade de recuperação. |

## 9. Consolidações necessárias para preparação da F1

O Roadmap Mestre prevê, antes da implementação da F1, os seguintes artefatos operacionais:

1. Matriz de Entidades da primeira versão.
2. Matriz de Perfis e Permissões, com validação da MAT-036.
3. Matriz de Estados: estado atual, ação, condição, próximo estado, permissão e auditoria.
4. Matriz de Requisitos: requisito, regra, entidade, processo, estado, permissão e teste.
5. Backlog da F1 em tarefas controladas.

Esses artefatos não autorizam iniciar F1 por si só. O Gate F0 precisa estar atendido e aprovado.

## 10. Regra para tratamento

Para cada pendência, o encerramento deverá registrar:

- decisão ou resultado da validação;
- responsável pela decisão;
- documento/requisito de origem;
- impacto sobre fases, entidades, estados, permissões e Tenants;
- evidência e data;
- necessidade de atualizar documentos relacionados.

É vedado encerrar pendência por suposição, conveniência de implementação ou decisão autônoma do executor. Se a questão afetar G0, deve ser submetida ao processo específico de governança.

## 11. Fontes oficiais

- `docs/especificacao/FECHAMENTO_DA_REVISÃO_ARQUITETURAL_DOC001_a_DOC042.txt`
- `docs/mestre/000_1_-_DOCUMENTO_MESTRE_DE_REQUISITOS.md`
- `docs/mestre/000_2_-_ROADMAP_MESTRE_DE_DESENVOLVIMENTO.md`
- `docs/mestre/000_3_-_MATRIZ_OPERACIONAL_DE_IMPLEMENTAÇÃO.md`
- `docs/mestre/000_4_-_MATRIZ_DE_PERFIS.md`
- Regras complementares de escopo do solicitante e responsabilidade financeira em `docs/especificacao/`.

## 12. Histórico

| Versão | Situação | Descrição |
|---|---|---|
| 1.0 | Publicado | Registro inicial de pendências e validações identificadas nos documentos oficiais; nenhuma pendência foi resolvida por inferência. |
