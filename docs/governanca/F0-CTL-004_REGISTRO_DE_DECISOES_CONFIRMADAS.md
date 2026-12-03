# F0.2 — Registro de Decisões Confirmadas

**Projeto:** GESTOQUE  
**Identificador:** F0-CTL-004  
**Versão:** 1.0  
**Status:** Publicado — registro inicial  
**Escopo:** decisões confirmadas e princípios arquiteturais consolidados que devem ser preservados durante o desenvolvimento.

## 1. Finalidade e autoridade

Este registro organiza decisões já estabelecidas na documentação oficial. Não cria requisitos, não substitui os documentos de origem e não transforma princípios arquiteturais em detalhes técnicos ainda não decididos.

Em caso de divergência, prevalecem os documentos oficiais de maior autoridade indicados em `docs/README.md`, especialmente os documentos mestres e as especificações de origem. Este registro deve ser atualizado por controle formal de mudança, mantendo histórico.

## 2. Classificação

- **C — Confirmado:** decisão estabelecida e a preservar.
- **A — Arquitetural consolidado:** princípio estrutural estabelecido; detalhes de implementação podem continuar pendentes.
- **C/A:** decisão confirmada com princípio arquitetural consolidado.
- **C/E ou A/P:** conceito consolidado com validação ou definição complementar ainda necessária.

## 3. Decisões protegidas

### 3.1 Plataforma, Tenant e governança

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-001 | A plataforma será multi-tenant. | C/A | Tenant é limite estrutural de dados, operação, configuração e autorização; não é mero filtro visual. |
| DEC-002 | Existe conceitualmente um único Root da plataforma. | C/A | Root pertence à governança da plataforma, fora do domínio operacional ordinário do Tenant; sua identidade real deve permanecer identificável ao atuar em contexto de Tenant. |
| DEC-003 | Existe mecanismo/conta separada de emergência (Break-Glass). | C/A | Não substitui Root nem fluxo normal; é excepcional, controlado e auditável. O procedimento operacional permanece pendente. |
| DEC-004 | Os elementos estruturais G0 incluem identidade Root, multi-tenancy, isolamento, autorização fundamental, auditoria e sua integridade, Break-Glass, identificação do Tenant, governança e controle de versão/mudança. | C/A | Não alterar por solicitação funcional ordinária ou instrução isolada ao executor. |
| DEC-005 | Lovable é executor de implementação, não autoridade de arquitetura ou governança. | C/A | Regras, estados, permissões, limites de Tenant e mudanças pertencem à governança do projeto. |

### 3.2 Domínio comercial, produto, preço e custo

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-006 | Produto e Estoque são conceitos distintos. | C | Produto é cadastro comercial; estoque é posição física/operacional. |
| DEC-007 | Custo de aquisição e preço de venda são conceitos distintos. | C | Preservar histórico de custo e de preço efetivamente praticado. |
| DEC-008 | A metodologia de avaliação do estoque é Custo Médio. | C | Não substituir por outra metodologia sem mudança formal. Precisão, arredondamento e gatilhos de atualização continuam sujeitos a especificação. |
| DEC-009 | Preço atual, histórico de preços e preço aplicado são distintos. | C | O preço aplicado fica preservado no contexto da operação; mudança futura não altera pedido ou venda anterior. |

### 3.3 Identidade, papéis, autorização e escopo

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-010 | User, Associated, Requestor, Financial Responsible, Approver, Stock Responsible e Delivery Responsible são conceitos distintos. | C | Uma pessoa pode exercer mais de uma função, sem fundir os conceitos. |
| DEC-011 | Solicitante não é necessariamente o Associado relacionado ao item. | C | A autorização do solicitante deve respeitar o escopo aplicável a cada item. |
| DEC-012 | Identidade, Perfil, Permissão, Escopo e Responsabilidade são dimensões distintas. | C/A | Possuir uma permissão não implica acesso irrestrito. |
| DEC-013 | Os níveis conceituais de escopo são E0 próprio, E1 associados vinculados, E2 grupo/seção, E3 Tenant e E4 plataforma/global. | A | A matriz definitiva de perfis, permissões e atribuições de escopo ainda requer validação. |
| DEC-014 | Autorização para solicitar não concede seleção irrestrita de associados. | C | Backend, consultas e dados retornados devem respeitar o escopo autorizado por item; alterações de vínculo não reescrevem histórico. |

### 3.4 Pedido, item, pagamento e operação

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-015 | Pedido é agregador; Item do Pedido possui ciclo próprio. | C | Um pedido pode conter itens em estados diferentes. |
| DEC-016 | Aprovação pode ser parcial, por item. | C | Indisponibilidade ou cancelamento de um item não cancela automaticamente os demais. |
| DEC-017 | Obrigação, pagamento informado, análise, pagamento confirmado, saldo e quitação são etapas/conceitos distintos. | C/A | Pagamento informado não equivale a pagamento confirmado; pagamento parcial é conceitualmente suportado. |
| DEC-018 | Existe o conceito de Autorização de Liberação para Pagamento Posterior. | C/E | Autorização não é pagamento, quitação, perdão de dívida ou reconhecimento jurídico automático de crédito; condições e natureza definitiva requerem validação. |
| DEC-019 | Entrega física e conclusão financeira não são necessariamente o mesmo evento. | C | Um item pode ser entregue e permanecer com saldo pendente sob autorização válida. |
| DEC-020 | Estoque físico, disponível, comprometido, em separação, separado, entregue/baixado, bloqueado, perdido/danificado e ajustado não devem ser confundidos em um único estado ambíguo. | C/A | Preservar dimensões necessárias para representar a operação. |
| DEC-021 | Inventário compara estoque registrado com estoque físico. | C/A | Divergência exige análise; ajuste é nova movimentação e não alteração silenciosa do histórico. |
| DEC-022 | Pedido não é Venda. | C/A | Pedido representa intenção/processo comercial; venda é fato comercial realizado. Nem todo item de pedido resulta em venda. |

### 3.5 Financeiro, histórico e controle

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-023 | Pagamento não equivale automaticamente a Receita. | A/P | O reconhecimento definitivo de receita permanece pendente. |
| DEC-024 | Resultado tem fórmula conceitual Receita menos Custos. | A/P | A apuração definitiva depende de regras de receita, custo, devoluções, estornos, perdas, descontos e ajustes. |
| DEC-025 | Correção não apaga o fato original. | C/A | Utilizar processos próprios de devolução, reversão, estorno ou ajuste; não reescrever silenciosamente o passado. |
| DEC-026 | Histórico é elemento estrutural e não deve ser apagado silenciosamente. | C | Correções geram novos fatos ou registros de correção. |
| DEC-027 | Histórico e Auditoria são distintos e ambos necessários. | C | Histórico mostra evolução do objeto; auditoria registra quem agiu, quando, em qual contexto e sob qual autoridade. |
| DEC-028 | Auditoria é transversal. | C/A | Registrar, conforme aplicável, autor, data/hora, Tenant, entidade, ação, resultado, estados anterior/novo, justificativa, autorização e contexto especial. |

### 3.6 Informação, integração, continuidade e dados

| ID | Decisão | Classe | Diretriz de preservação |
|---|---|---|---|
| DEC-029 | Relatórios consomem fontes oficiais e não criam fonte paralela da verdade. | C/A | Acesso considera perfil, permissão, escopo, sensibilidade, detalhamento e exportação. |
| DEC-030 | Visualizar não implica autorização automática para exportar. | C | Exportação é acesso aos dados e deve respeitar autorização e escopo. |
| DEC-031 | Busca localiza apenas dados que o usuário já pode acessar. | C | Busca e filtros não concedem nem ampliam autorização. |
| DEC-032 | Dashboards são apresentação/interpretação, não fonte de verdade nem mecanismo de autorização. | C/A | Drill-down deve revalidar autorização. |
| DEC-033 | Evento, Notificação e Ação do usuário são conceitos distintos. | C/A | Notificação não altera estado; leitura não confirma operação; falha de comunicação não invalida fato de negócio. |
| DEC-034 | Documento/comprovante é evidência, não automaticamente o fato de negócio. | C/A | Comprovante de pagamento não confirma pagamento; foto não registra automaticamente entrega; documento de aquisição não efetiva entrada de estoque. |
| DEC-035 | Integrações não podem ultrapassar autorização, quebrar isolamento de Tenant, alterar fatos internos sem regra, duplicar operações ou substituir a fonte interna da verdade. | C/A | Preservar referências internas e externas. |
| DEC-036 | Operações críticas devem prevenir ou tratar duplicidade (idempotência). | C/A | A decisão arquitetural está consolidada; mecanismo técnico ainda não foi escolhido. |
| DEC-037 | Falha técnica não significa automaticamente cancelamento do negócio. | C/A | Distinguir falha, resultado desconhecido, parcial e completo. |
| DEC-038 | Backup e recuperação são conceitos distintos. | C/A | Recuperações devem ser controladas, testadas, rastreáveis, compatíveis com Tenant e histórico e reconciliáveis. |
| DEC-039 | Planilhas existentes são evidência AS-IS, não modelo TO-BE. | C/A | Migração preserva origem, normaliza e valida; ambiguidades devem ser identificadas, sem inventar dados. |
| DEC-040 | Dados históricos não comprovados não devem ser inventados. | C | Não fabricar pagamentos, vendas, associados, responsáveis, datas, preços, custos ou estados históricos. |
| DEC-041 | Tenant pode configurar aspectos operacionais permitidos, mas não alterar livremente elementos estruturais. | C/A | G0, Root, isolamento, integridade da auditoria, segurança estrutural, governança e arquitetura fundamental não são configurações livres do Tenant. |
| DEC-042 | Nem todo conceito deve ser reduzido a um único campo de estado. | C/A | Manter dimensões separadas quando necessário para evitar ambiguidade e explosão combinatória. |

## 4. Regra de alteração

Nenhuma decisão deste registro poderá ser alterada por implementação unilateral. A proposta de mudança deve identificar motivo, requisito, regra, entidades, estados, permissões, Tenants afetados, impactos, riscos, testes, regressão, necessidade de UAT e eventual descongelamento. Alterações em G0 exigem submissão específica à governança.

## 5. Fontes oficiais

- `docs/especificacao/FECHAMENTO_DA_REVISÃO_ARQUITETURAL_DOC001_a_DOC042.txt`
- DOC-001 a DOC-042, respeitando as fontes oficiais e substituições registradas em `docs/README.md`.
- `docs/especificacao/REGRA_-_ESCOPO_DE_ACESSO_DO_SOLICITANTE_AOS_ASSOCIADOS.txt`
- `docs/especificacao/REGRA_-_RESPONSABILIDADE_FINANCEIRA_E_PAGAMENTO_POR_ASSOCIADO.txt`
- `docs/mestre/000_1_-_DOCUMENTO_MESTRE_DE_REQUISITOS.md`
- `docs/mestre/000_2_-_ROADMAP_MESTRE_DE_DESENVOLVIMENTO.md`
- `docs/mestre/000_3_-_MATRIZ_OPERACIONAL_DE_IMPLEMENTAÇÃO.md`

## 6. Histórico

| Versão | Situação | Descrição |
|---|---|---|
| 1.0 | Publicado | Registro inicial derivado das decisões e princípios já documentados; não cria decisões novas. |
