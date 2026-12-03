**MATRIZ OPERACIONAL DE IMPLEMENTAÇÃO**

**Plataforma Comercial Multi-Tenant para Grupos Escoteiros**

**Produto:** Plataforma Comercial Multi-Tenant  
**Ambiente de desenvolvimento:** Lovable  
**Versão:** 1.0  
**Status:** BASELINE OPERACIONAL PARA IMPLEMENTAÇÃO CONTROLADA  
**Base:** DOC-001 a DOC-042 + Documento Mestre de Requisitos V1.0 + Roadmap Mestre V1.0

------------------------------------------------------------------------

**1. FINALIDADE**

A presente Matriz Operacional de Implementação transforma os requisitos e o roadmap em uma estrutura de controle para o desenvolvimento.

Seu objetivo é estabelecer, para cada domínio:

- o que deverá ser implementado;

- por que deverá ser implementado;

- quais entidades estão envolvidas;

- quais regras deverão ser respeitadas;

- quais estados existem;

- quais permissões são necessárias;

- quais dependências existem;

- quais testes deverão ser executados;

- qual evidência deverá ser produzida;

- qual gate deverá ser atendido;

- quais pontos ainda dependem de decisão.

Esta matriz deverá ser utilizada como referência para o desenvolvimento no Lovable.

------------------------------------------------------------------------

**2. PRINCÍPIO CENTRAL**

A implementação deverá seguir:

**Requisito → Entidade → Regra → Estado → Permissão → Processo → Interface → Teste → Evidência → Homologação**

Nenhuma funcionalidade deverá ser considerada concluída somente porque sua interface foi construída.

------------------------------------------------------------------------

**3. LEGENDA DE CONTROLE**

| **Código** | **Significado**                 |
|------------|---------------------------------|
| C          | Confirmado                      |
| A          | Consolidado arquiteturalmente   |
| P          | Pendente                        |
| V          | Necessita validação             |
| B          | Bloqueado por dependência       |
| I          | Implementável                   |
| H          | Necessita homologação           |
| G0         | Governança estrutural protegida |

------------------------------------------------------------------------

**4. ESTRUTURA OPERACIONAL**

A matriz está organizada nos seguintes níveis:

1.  Fundação;

2.  Identidade e acesso;

3.  Tenants;

4.  Associados;

5.  Catálogo;

6.  Preços;

7.  Aquisições;

8.  Estoque;

9.  Pedidos;

10. Financeiro;

11. Autorizações;

12. Separação;

13. Entrega;

14. Vendas;

15. Econômico;

16. Inventário;

17. Devoluções/estornos/ajustes;

18. Relatórios;

19. Dashboards;

20. Pesquisa;

21. Notificações;

22. Documentos;

23. Auditoria;

24. Integrações;

25. Migração;

26. Backup/recuperação;

27. Testes e UAT.

------------------------------------------------------------------------

**5. MATRIZ MESTRA DE IMPLEMENTAÇÃO**

| **ID** | **Domínio** | **Componente** | **Situação** | **Prioridade** | **Dependência** | **Gate** |
|----|----|----|----|----|----|----|
| IMPL-001 | Governança | Baseline documental | C | P0 | Nenhuma | F0 |
| IMPL-002 | Governança | G0 | C | P0 | IMPL-001 | F0 |
| IMPL-003 | Governança | Controle de mudanças | A | P0 | IMPL-001 | F0 |
| IMPL-004 | Plataforma | Tenant | C | P0 | F0 | F1 |
| IMPL-005 | Plataforma | Isolamento Tenant | C/G0 | P0 | IMPL-004 | F1 |
| IMPL-006 | Plataforma | Root | C/G0 | P0 | IMPL-004 | F1 |
| IMPL-007 | Plataforma | Contexto Root/Tenant | C | P0 | IMPL-006 | F1 |
| IMPL-008 | Segurança | Usuários | A | P0 | IMPL-004 | F1 |
| IMPL-009 | Segurança | Perfis | P | P0 | IMPL-008 | F1 |
| IMPL-010 | Segurança | Permissões | P | P0 | IMPL-009 | F1 |
| IMPL-011 | Segurança | Escopos | P | P0 | IMPL-010 | F1 |
| IMPL-012 | Segurança | Auditoria | C/G0 | P0 | IMPL-004 | F1 |
| IMPL-013 | Cadastro | Associados | C | P0 | IMPL-008 | F2 |
| IMPL-014 | Cadastro | Vínculos | A | P0 | IMPL-013 | F2 |
| IMPL-015 | Cadastro | Seções/Ramos | P | P1 | IMPL-013 | F2 |
| IMPL-016 | Cadastro | Responsável financeiro | A | P0 | IMPL-013 | F2/F5 |
| IMPL-017 | Catálogo | Produtos | C | P0 | F2 | F3 |
| IMPL-018 | Catálogo | Categorias | A | P1 | IMPL-017 | F3 |
| IMPL-019 | Catálogo | Imagens | A | P1 | IMPL-017 | F3 |
| IMPL-020 | Comercial | Preço vigente | A | P0 | IMPL-017 | F3 |
| IMPL-021 | Comercial | Histórico de preço | C | P0 | IMPL-020 | F3 |
| IMPL-022 | Aquisição | Aquisição | A | P0 | IMPL-017 | F3 |
| IMPL-023 | Aquisição | Recebimento | A | P0 | IMPL-022 | F3 |
| IMPL-024 | Estoque | Estoque | C | P0 | IMPL-017 | F3 |
| IMPL-025 | Estoque | Movimentos | C | P0 | IMPL-024 | F3 |
| IMPL-026 | Estoque | Disponibilidade | A | P0 | IMPL-025 | F3 |
| IMPL-027 | Custos | Custo Médio | C | P0 | IMPL-022/025 | F3 |
| IMPL-028 | Loja | Catálogo operacional | C | P0 | F3 | F4 |
| IMPL-029 | Pedido | Pedido | C | P0 | IMPL-013/028 | F4 |
| IMPL-030 | Pedido | Item do pedido | C | P0 | IMPL-029 | F4 |
| IMPL-031 | Pedido | Pedido multiassociado | C | P0 | IMPL-030 | F4 |
| IMPL-032 | Pedido | Máquina de estados | C/A | P0 | IMPL-030 | F4 |
| IMPL-033 | Pedido | Aprovação parcial | C | P0 | IMPL-032 | F4 |
| IMPL-034 | Pedido | Aguardando reposição | C | P0 | IMPL-032 | F4 |
| IMPL-035 | Pedido | Cancelamento de item | C | P0 | IMPL-032 | F4 |
| IMPL-036 | Pedido | Cancelamento integral | A | P1 | IMPL-035 | F4 |
| IMPL-037 | Financeiro | Obrigação | P | P0 | IMPL-030 | F5 |
| IMPL-038 | Financeiro | Pagamento | A | P0 | IMPL-037 | F5 |
| IMPL-039 | Financeiro | Pagamento parcial | C | P0 | IMPL-038 | F5 |
| IMPL-040 | Financeiro | Comprovante | A | P1 | IMPL-038 | F5 |
| IMPL-041 | Financeiro | Confirmação | A | P0 | IMPL-038 | F5 |
| IMPL-042 | Financeiro | Saldo | C | P0 | IMPL-039 | F5 |
| IMPL-043 | Autorização | Pagamento posterior | C/P | P0 | IMPL-037/039 | F6 |
| IMPL-044 | Autorização | Alçadas | P | P0 | IMPL-043 | F6 |
| IMPL-045 | Operação | Separação | C | P0 | F5/F6 | F6 |
| IMPL-046 | Operação | Separação parcial | C | P0 | IMPL-045 | F6 |
| IMPL-047 | Operação | Entrega | C | P0 | IMPL-045 | F6 |
| IMPL-048 | Operação | Entrega parcial | C | P0 | IMPL-047 | F6 |
| IMPL-049 | Estoque | Baixa | P | P0 | IMPL-047 | F6 |
| IMPL-050 | Comercial | Venda | A | P0 | IMPL-049 | F6 |
| IMPL-051 | Econômico | Receita | P | P1 | IMPL-050 | F7 |
| IMPL-052 | Econômico | Custo da venda | C | P0 | IMPL-027/050 | F7 |
| IMPL-053 | Econômico | Resultado | P | P1 | IMPL-051/052 | F7 |
| IMPL-054 | Inventário | Inventário | A | P1 | IMPL-025 | F7 |
| IMPL-055 | Inventário | Ajustes | A | P1 | IMPL-054 | F7 |
| IMPL-056 | Exceções | Devoluções | A/P | P1 | IMPL-050 | F7 |
| IMPL-057 | Exceções | Estornos | A/P | P1 | IMPL-050/038 | F7 |
| IMPL-058 | Exceções | Perdas/danos | P | P1 | IMPL-025 | F7 |
| IMPL-059 | Informação | Pesquisa | A | P1 | F4/F5 | F8 |
| IMPL-060 | Informação | Relatórios | A | P1 | Domínios oficiais | F8 |
| IMPL-061 | Informação | Exportação | A | P1 | IMPL-060/010 | F8 |
| IMPL-062 | Informação | Dashboards | A | P2 | IMPL-060 | F8 |
| IMPL-063 | Comunicação | Notificações | A | P1 | Eventos | F8 |
| IMPL-064 | Evidência | Documentos | A | P1 | Domínios | F8 |
| IMPL-065 | Governança | Auditoria transversal | C/G0 | P0 | Todos | Todos |
| IMPL-066 | Integração | Contratos | P | P3 | F9 | F9 |
| IMPL-067 | Integração | Idempotência | A | P0 | F1 | Todos |
| IMPL-068 | Integração | Reconciliação | A | P1 | F7/F9 | F9 |
| IMPL-069 | Migração | Preparação | A | P1 | F3 | F9 |
| IMPL-070 | Migração | Normalização | A | P1 | IMPL-069 | F9 |
| IMPL-071 | Migração | Homologação | A | P1 | IMPL-070 | F9 |
| IMPL-072 | Migração | Carga definitiva | A | P1 | IMPL-071 | F9 |
| IMPL-073 | Resiliência | Backup | A | P0 | F1 | F10 |
| IMPL-074 | Resiliência | Recuperação | P | P0 | IMPL-073 | F10 |
| IMPL-075 | Testes | Testes integrados | A | P0 | F6/F7 | F10 |
| IMPL-076 | Testes | Segurança | A | P0 | F1 | Todos |
| IMPL-077 | Testes | Regressão | A | P0 | Todas | Todos |
| IMPL-078 | Testes | UAT | A | P0 | Gates | Todos |
| IMPL-079 | Produção | Go/No-Go | A | P0 | F10 | Produção |

------------------------------------------------------------------------

**6. MATRIZ DE ENTIDADES**

**6.1 Governança**

| **Entidade**         | **Finalidade**           | **Situação** |
|----------------------|--------------------------|--------------|
| Tenant               | Isolamento institucional | C            |
| License              | Controle de licença      | C            |
| Global Configuration | Configuração global      | A            |
| Change Request       | Controle de mudança      | A            |
| Freeze               | Controle de congelamento | A            |
| Audit Event          | Rastreabilidade          | C/G0         |

------------------------------------------------------------------------

**6.2 Identidade**

| **Entidade**      | **Finalidade**        | **Situação** |
|-------------------|-----------------------|--------------|
| User              | Identidade            | C            |
| Role              | Perfil                | A/P          |
| Permission        | Autorização funcional | A/P          |
| User-Tenant       | Vínculo com Tenant    | A            |
| Invitation        | Convite               | A            |
| Credential/Access | Acesso                | A/P          |

**6.3 Pessoas**

| **Entidade**             | **Finalidade**              | **Situação** |
|--------------------------|-----------------------------|--------------|
| Associated               | Associado escotista         | C            |
| Branch/Section           | Ramo/seção                  | A/P          |
| Financial Responsibility | Responsabilidade financeira | A/P          |

------------------------------------------------------------------------

**6.4 Comercial**

| **Entidade**  | **Finalidade** | **Situação** |
|---------------|----------------|--------------|
| Product       | Produto        | C            |
| Category      | Categoria      | A            |
| Image         | Imagem         | A            |
| Price         | Preço          | A            |
| Price History | Histórico      | C            |

------------------------------------------------------------------------

**6.5 Estoque**

| **Entidade**    | **Finalidade** | **Situação** |
|-----------------|----------------|--------------|
| Acquisition     | Aquisição      | A            |
| Receipt         | Recebimento    | A            |
| Stock           | Estoque        | C            |
| Stock Movement  | Movimento      | C            |
| Inventory       | Inventário     | A            |
| Inventory Count | Contagem       | A            |
| Adjustment      | Ajuste         | A            |
| Loss/Damage     | Perda/dano     | P            |

------------------------------------------------------------------------

**6.6 Pedido**

| **Entidade**       | **Finalidade**      | **Situação** |
|--------------------|---------------------|--------------|
| Order              | Pedido              | C            |
| Order Item         | Item                | C            |
| Item State History | Histórico           | C            |
| Decision/Event     | Decisão operacional | A            |

------------------------------------------------------------------------

**6.7 Financeiro**

| **Entidade**         | **Finalidade**    | **Situação** |
|----------------------|-------------------|--------------|
| Financial Obligation | Obrigação         | P            |
| Payment              | Pagamento         | A            |
| Payment Proof        | Comprovante       | A            |
| Financial Balance    | Saldo             | C            |
| Credit               | Crédito           | P            |
| Reversal/Refund      | Estorno/reembolso | P            |

------------------------------------------------------------------------

**6.8 Operação**

| **Entidade**  | **Finalidade**          | **Situação** |
|---------------|-------------------------|--------------|
| Authorization | Autorização excepcional | C/A          |
| Separation    | Separação               | A            |
| Delivery      | Entrega                 | A            |
| Sale          | Venda                   | A            |
| Sale Item     | Item vendido            | A            |
| Return        | Devolução               | A/P          |
| Cancellation  | Cancelamento            | A            |
| Reversal      | Reversão                | A/P          |

------------------------------------------------------------------------

**6.9 Econômico**

| **Entidade** | **Finalidade** | **Situação** |
|--------------|----------------|--------------|
| Revenue      | Receita        | P            |
| Cost         | Custo          | C            |
| Result       | Resultado      | P            |

------------------------------------------------------------------------

**7. MATRIZ DE PERFIS, PERMISSÕES E ESCOPOS**

A matriz definitiva ainda deverá ser formalizada.

Entretanto, a estrutura de implementação deverá suportar os seguintes conceitos:

| **Perfil conceitual**     | **Escopo provável** | **Situação** |
|---------------------------|---------------------|--------------|
| Solicitante               | E0/E1               | P            |
| Responsável por associado | E1                  | A/P          |
| Chefe de seção            | E1/E2               | A/P          |
| Responsável estoque       | E2/E3               | A/P          |
| Responsável financeiro    | E1/E2/E3            | A/P          |
| Administração             | E3                  | A/P          |
| Administrador Tenant      | E3                  | C/A          |
| Root                      | E4                  | C            |
| Break-Glass               | E4 excepcional      | C/A          |

**Importante:** esta tabela não autoriza a implementação desses perfis como definitivos.

A matriz de autorização deverá ser formalizada antes do fechamento da F1.

------------------------------------------------------------------------

**8. MATRIZ DE AÇÕES CRÍTICAS**

| **Ação** | **Requer permissão** | **Escopo** | **Auditoria** | **Possível dupla autorização** |
|----|----|----|----|----|
| Criar Tenant | Sim | Global | Sim | Sim |
| Alterar Tenant | Sim | Global | Sim | Conforme risco |
| Criar Administrador | Sim | Tenant | Sim | Sim |
| Alterar Administrador | Sim | Tenant | Sim | Sim |
| Criar usuário | Sim | Tenant | Sim | Conforme regra |
| Alterar escopo | Sim | Tenant | Sim | Conforme risco |
| Aprovar item | Sim | Operacional | Sim | Conforme alçada |
| Cancelar item | Sim | Operacional | Sim | Conforme risco |
| Cancelar pedido | Sim | Operacional | Sim | Conforme risco |
| Confirmar pagamento | Sim | Financeiro | Sim | Conforme alçada |
| Autorizar pagamento posterior | Sim | Financeiro/operacional | Sim | Sim |
| Ajustar estoque | Sim | Estoque | Sim | Conforme risco |
| Estornar | Sim | Financeiro/comercial | Sim | Conforme risco |
| Alterar G0 | Excepcional | Global | Sim | Obrigatória |
| Exportar dados sensíveis | Sim | Escopo autorizado | Sim | Conforme regra |

------------------------------------------------------------------------

**9. MATRIZ DE ESTADOS DO ITEM**

| **Estado** | **Entrada** | **Pode avançar para** | **Observação** |
|----|----|----|----|
| Rascunho | Criação | Solicitado | Ainda não enviado |
| Solicitado | Envio | Em análise | Pedido recebido |
| Em análise | Avaliação | Aprovado / Aguardando reposição / Cancelado | Item independente |
| Aprovado | Aprovação | Aguardando pagamento | Regra normal |
| Aguardando reposição | Falta de estoque | Em análise / Cancelado | Não concluir |
| Cancelado | Cancelamento | — | Terminal |
| Aguardando pagamento | Obrigação | Pago/Parcial/Autorização | Detalhamento financeiro |
| Parcialmente pago | Pagamento parcial | Aguardando pagamento / Autorização / Operação | Saldo permanece |
| Liberado excepcionalmente | Autorização | Em separação | Não significa pagamento |
| Em separação | Liberação | Separado | Operação física |
| Separado | Separação concluída | Em entrega | — |
| Em entrega | Saída operacional | Entregue | — |
| Entregue | Entrega | Concluído / Pendente pagamento | Não necessariamente quitado |
| Pendente de pagamento | Entrega com saldo | Concluído | Exige quitação |
| Concluído | Finalização | — | Terminal |

------------------------------------------------------------------------

**10. MATRIZ DE TRANSIÇÕES PROTEGIDAS**

As seguintes transições não deverão ocorrer normalmente:

| **Origem**           | **Destino**  | **Regra**                |
|----------------------|--------------|--------------------------|
| Cancelado            | Em separação | Proibido                 |
| Cancelado            | Entregue     | Proibido                 |
| Cancelado            | Concluído    | Proibido                 |
| Concluído            | Em separação | Proibido                 |
| Aguardando reposição | Entregue     | Proibido                 |
| Aguardando pagamento | Entregue     | Exige autorização válida |
| Pendente pagamento   | Concluído    | Exige quitação           |
| Não aprovado         | Separação    | Proibido                 |

------------------------------------------------------------------------

**11. MATRIZ DE PROCESSOS**

**Processo P01 — Cadastro de produto**

**Entrada:** informação do produto  
**Entidade:** Product  
**Saída:** produto disponível no catálogo  
**Auditoria:** sim  
**Dependência:** Tenant

------------------------------------------------------------------------

**Processo P02 — Aquisição**

**Entrada:** aquisição  
**Entidades:** Acquisition + Acquisition Item  
**Saída:** aquisição registrada  
**Dependência:** Produto

------------------------------------------------------------------------

**Processo P03 — Recebimento**

**Entrada:** aquisição  
**Saída:** recebimento  
**Impacto:** estoque/custo  
**Dependência:** aquisição

------------------------------------------------------------------------

**Processo P04 — Entrada em estoque**

**Entrada:** recebimento confirmado  
**Saída:** Stock Movement  
**Impacto:** saldo/Custo Médio

------------------------------------------------------------------------

**Processo P05 — Pedido**

**Entrada:** solicitação  
**Saída:** Order + Order Item

------------------------------------------------------------------------

**Processo P06 — Análise**

**Entrada:** pedido solicitado  
**Saída:** item aprovado/aguardando reposição/cancelado

------------------------------------------------------------------------

**Processo P07 — Pagamento**

**Entrada:** obrigação  
**Saída:** pagamento informado/confirmado

------------------------------------------------------------------------

**Processo P08 — Autorização excepcional**

**Entrada:** solicitação de liberação  
**Saída:** autorização aprovada/negada

------------------------------------------------------------------------

**Processo P09 — Separação**

**Entrada:** item elegível  
**Saída:** separado

------------------------------------------------------------------------

**Processo P10 — Entrega**

**Entrada:** item separado  
**Saída:** entregue

------------------------------------------------------------------------

**Processo P11 — Venda**

**Entrada:** item efetivamente vendido  
**Saída:** Sale

------------------------------------------------------------------------

**Processo P12 — Resultado**

**Entrada:** receita + custo  
**Saída:** resultado conforme regra econômica

------------------------------------------------------------------------

**12. MATRIZ DE DEPENDÊNCIAS**

| **Funcionalidade**    | **Depende de**                          |
|-----------------------|-----------------------------------------|
| Pedido                | Usuário + Associado + Produto           |
| Aprovação             | Pedido + Permissão                      |
| Reposição             | Pedido + Estoque                        |
| Pagamento             | Pedido + Obrigação                      |
| Pagamento parcial     | Obrigação                               |
| Autorização posterior | Obrigação + Permissão                   |
| Separação             | Aprovação + Disponibilidade/Autorização |
| Entrega               | Separação                               |
| Baixa                 | Regra de estoque                        |
| Venda                 | Operação física/comercial               |
| Custo                 | Custo Médio                             |
| Resultado             | Receita + Custo                         |
| Relatórios            | Dados dos domínios                      |
| Dashboard             | Relatórios/Indicadores                  |
| Migração              | Modelo consolidado                      |
| Integração            | Contrato definido                       |

------------------------------------------------------------------------

**13. MATRIZ DE REQUISITOS × ENTIDADES**

| **Requisito** | **Entidades principais** |
|---------------|--------------------------|
| Multi-tenancy | Tenant                   |
| Root          | User + Tenant + Audit    |
| Usuário       | User                     |
| Permissões    | Role + Permission        |
| Associado     | Associated               |
| Vínculo       | User + Associated        |
| Produto       | Product                  |
| Preço         | Product + Price          |
| Custo         | Acquisition + Cost       |
| Estoque       | Stock + Movement         |
| Pedido        | Order                    |
| Item          | Order Item               |
| Pagamento     | Obligation + Payment     |
| Saldo         | Obligation + Payment     |
| Autorização   | Authorization            |
| Separação     | Separation               |
| Entrega       | Delivery                 |
| Venda         | Sale                     |
| Receita       | Revenue                  |
| Resultado     | Revenue + Cost           |
| Inventário    | Inventory                |
| Devolução     | Return                   |
| Estorno       | Reversal                 |
| Auditoria     | Audit Event              |
| Notificação   | Event + Notification     |
| Relatório     | Dados oficiais           |
| Integração    | Integration Event        |

------------------------------------------------------------------------

**14. MATRIZ DE REQUISITOS × TESTES**

| **ID** | **Requisito**     | **Teste mínimo**                       |
|--------|-------------------|----------------------------------------|
| T-001  | Multi-tenancy     | Tenant A não acessa Tenant B           |
| T-002  | Root              | Root acessa Tenant mantendo identidade |
| T-003  | Usuário           | Usuário só acessa escopo autorizado    |
| T-004  | Associado         | Vínculo correto                        |
| T-005  | Produto           | Produto cadastrado                     |
| T-006  | Custo Médio       | Cálculo correto                        |
| T-007  | Estoque           | Entrada/saída/saldo                    |
| T-008  | Pedido            | Criação                                |
| T-009  | Multiassociado    | Itens com associados diferentes        |
| T-010  | Aprovação parcial | Itens em situações diferentes          |
| T-011  | Reposição         | Item aguardando reposição              |
| T-012  | Cancelamento      | Cancelar somente item                  |
| T-013  | Pagamento         | Pagamento confirmado                   |
| T-014  | Parcial           | Saldo permanece                        |
| T-015  | Autorização       | Liberação excepcional                  |
| T-016  | Separação         | Separação parcial                      |
| T-017  | Entrega           | Entrega parcial                        |
| T-018  | Venda             | Venda efetiva                          |
| T-019  | Receita           | Regra oficial                          |
| T-020  | Resultado         | Receita − custo                        |
| T-021  | Inventário        | Divergência/ajuste                     |
| T-022  | Devolução         | Retorno controlado                     |
| T-023  | Estorno           | Histórico preservado                   |
| T-024  | Auditoria         | Evento registrado                      |
| T-025  | Exportação        | Respeita escopo                        |
| T-026  | Integração        | Não duplica operação                   |
| T-027  | Migração          | Não perde registro                     |
| T-028  | Backup            | Recuperação validada                   |
| T-029  | Regressão         | Funcionalidades anteriores permanecem  |

------------------------------------------------------------------------

**15. MATRIZ DE EXCEÇÕES**

O desenvolvimento deverá prever explicitamente:

| **Exceção**               | **Tratamento**                         |
|---------------------------|----------------------------------------|
| Produto indisponível      | Aguardar reposição ou cancelar item    |
| Produto descontinuado     | Cancelamento conforme regra            |
| Pagamento parcial         | Manter saldo                           |
| Pagamento não confirmado  | Manter pendência                       |
| Pagamento recusado        | Não concluir obrigação                 |
| Liberação excepcional     | Exigir autorização                     |
| Entrega com saldo         | Permitir somente com regra/autorização |
| Devolução                 | Criar evento de retorno                |
| Estorno                   | Criar evento reverso                   |
| Divergência de estoque    | Analisar antes de ajustar              |
| Falha de integração       | Não duplicar operação                  |
| Falha de notificação      | Não alterar operação                   |
| Erro de processamento     | Reconciliar                            |
| Usuário sem escopo        | Bloquear                               |
| Tenant incorreto          | Bloquear                               |
| Exportação fora do escopo | Bloquear                               |

------------------------------------------------------------------------

**16. MATRIZ DE AUDITORIA**

| **Domínio**  | **Evento**          | **Auditoria** |
|--------------|---------------------|---------------|
| Tenant       | Criação             | Obrigatória   |
| Tenant       | Alteração crítica   | Obrigatória   |
| Usuário      | Criação             | Obrigatória   |
| Usuário      | Alteração de acesso | Obrigatória   |
| Associado    | Alteração relevante | Obrigatória   |
| Pedido       | Criação             | Obrigatória   |
| Item         | Mudança de estado   | Obrigatória   |
| Pagamento    | Registro            | Obrigatória   |
| Pagamento    | Confirmação         | Obrigatória   |
| Autorização  | Criação             | Obrigatória   |
| Autorização  | Uso                 | Obrigatória   |
| Estoque      | Movimento           | Obrigatória   |
| Estoque      | Ajuste              | Obrigatória   |
| Inventário   | Fechamento          | Obrigatória   |
| Venda        | Registro            | Obrigatória   |
| Estorno      | Registro            | Obrigatória   |
| Configuração | Alteração crítica   | Obrigatória   |
| Exportação   | Dados sensíveis     | Obrigatória   |
| Root         | Contexto Tenant     | Obrigatória   |
| Break-Glass  | Uso                 | Obrigatória   |

------------------------------------------------------------------------

**17. MATRIZ DE SEGURANÇA**

Cada funcionalidade deverá ser avaliada em cinco dimensões:

**S1 — Identidade**

Quem é o usuário?

**S2 — Tenant**

Em qual Tenant está operando?

**S3 — Permissão**

Possui autorização funcional?

**S4 — Escopo**

Pode acessar aquele dado específico?

**S5 — Estado**

A operação é permitida naquele estado?

Uma operação somente deverá prosseguir quando as condições necessárias forem atendidas.

------------------------------------------------------------------------

**18. MATRIZ DE DESENVOLVIMENTO POR FASE**

**F0 — Governança**

**Implementar**

- controle documental;

- versionamento;

- baseline;

- registro de mudança;

- congelamento.

**Não implementar ainda**

- funcionalidades comerciais.

**Gate**

**Governança preparada.**

------------------------------------------------------------------------

**19. F1 — FUNDAÇÃO**

**Implementar**

- Tenant;

- Root;

- contexto;

- usuários;

- autenticação;

- autorização;

- auditoria;

- estrutura de escopo.

**Bloqueios**

Perfis e permissões definitivos deverão ser validados.

**Gate**

**Fundação homologada.**

------------------------------------------------------------------------

**20. F2 — CADASTROS**

**Implementar**

- Associados;

- vínculos;

- seções;

- responsabilidade financeira;

- configurações autorizadas.

**Gate**

**Cadastros homologados.**

**21. F3 — CATÁLOGO E ESTOQUE**

**Implementar**

- produtos;

- categorias;

- imagens;

- preços;

- aquisição;

- recebimento;

- estoque;

- movimentos;

- Custo Médio.

**Bloqueios**

Ainda não definir:

- reserva;

- estoque negativo;

- momento definitivo da baixa.

**Gate**

**Catálogo/estoque homologados.**

------------------------------------------------------------------------

**22. F4 — PEDIDOS**

**Implementar**

- loja;

- pedido;

- itens;

- associado por item;

- multiassociado;

- aprovação parcial;

- reposição;

- cancelamento;

- estados.

**Gate**

**Máquina de pedidos homologada.**

------------------------------------------------------------------------

**23. F5 — FINANCEIRO**

**Implementar**

- obrigação;

- pagamento;

- pagamento parcial;

- saldo;

- comprovante;

- confirmação.

**Bloqueios**

Não definir sem decisão:

- juros;

- vencimento;

- crédito;

- reconhecimento de receita.

**Gate**

**Financeiro operacional homologado.**

------------------------------------------------------------------------

**24. F6 — OPERAÇÃO COMERCIAL**

**Implementar**

- autorização excepcional;

- separação;

- entrega;

- baixa;

- venda.

**Bloqueio crítico**

A regra definitiva da autorização de pagamento posterior deverá ser fechada antes da implementação definitiva.

**Gate**

**Operação comercial homologada.**

------------------------------------------------------------------------

**25. F7 — ECONÔMICO**

**Implementar**

- custo;

- receita;

- resultado;

- inventário;

- ajustes;

- devoluções;

- estornos.

**Bloqueios**

- reconhecimento de receita;

- tratamento econômico das perdas;

- devoluções;

- estornos.

**Gate**

**Controle econômico homologado.**

------------------------------------------------------------------------

**26. F8 — INFORMAÇÃO**

**Implementar**

- pesquisa;

- relatórios;

- exportação;

- dashboards;

- notificações;

- documentos.

**Gate**

**Informação homologada.**

------------------------------------------------------------------------

**27. F9 — MIGRAÇÃO**

**Implementar**

- extração;

- normalização;

- validação;

- carga de homologação;

- reconciliação;

- carga definitiva.

**Gate**

**Dados históricos homologados.**

------------------------------------------------------------------------

**28. F10 — PRODUÇÃO**

**Verificar**

- segurança;

- Tenant;

- auditoria;

- dados;

- estoque;

- financeiro;

- comercial;

- econômico;

- backup;

- recuperação;

- migração;

- regressão;

- UAT.

**Resultado**

**Go / No-Go**

------------------------------------------------------------------------

**29. MATRIZ DE GATES**

| **Gate** | **Condição de aprovação**        |
|----------|----------------------------------|
| G0       | Governança estabelecida          |
| G1       | Fundação segura                  |
| G2       | Cadastros consistentes           |
| G3       | Estoque consistente              |
| G4       | Pedidos e estados consistentes   |
| G5       | Financeiro consistente           |
| G6       | Operação comercial consistente   |
| G7       | Econômico/inventário consistente |
| G8       | Informação autorizada            |
| G9       | Migração reconciliada            |
| G10      | Sistema pronto para produção     |

------------------------------------------------------------------------

**30. CRITÉRIO DE BLOQUEIO**

Uma fase deverá ser marcada como **BLOQUEADA** quando uma pendência comprometer:

- segurança;

- integridade financeira;

- integridade patrimonial;

- isolamento;

- auditoria;

- máquina de estados;

- autorização;

- histórico;

- resultado econômico.

O desenvolvimento não deverá contornar o bloqueio criando regra não aprovada.

------------------------------------------------------------------------

**31. MATRIZ DE PENDÊNCIAS CRÍTICAS**

| **Pendência**             | **Impacto**            | **Fase afetada** |
|---------------------------|------------------------|------------------|
| Perfis definitivos        | Alto                   | F1               |
| Permissões                | Alto                   | F1               |
| Escopos                   | Alto                   | F1/F2            |
| Dupla autorização         | Alto                   | F1/F6            |
| Break-Glass               | Alto                   | F1               |
| Obrigação financeira      | Alto                   | F5               |
| Reconhecimento de receita | Alto                   | F7               |
| Autorização posterior     | Alto                   | F6               |
| Reserva de estoque        | Alto                   | F3/F6            |
| Momento da baixa          | Alto                   | F6               |
| Devolução                 | Médio/alto             | F7               |
| Perdas/danos              | Médio                  | F7               |
| Preço/promos              | Médio                  | F3/F4            |
| Relatórios definitivos    | Médio                  | F8               |
| Indicadores               | Médio                  | F8               |
| Integrações               | Baixo na primeira fase | F9               |
| RPO/RTO                   | Alto para produção     | F10              |

------------------------------------------------------------------------

**32. MATRIZ DE ENTREGÁVEIS**

Cada fase deverá produzir:

**F0**

- baseline;

- controle de mudanças;

- governança.

**F1**

- fundação;

- Tenant;

- Root;

- acesso;

- auditoria.

**F2**

- associados;

- vínculos;

- configurações.

**F3**

- catálogo;

- estoque;

- Custo Médio.

**F4**

- loja;

- pedidos;

- estados.

**F5**

- financeiro operacional.

**F6**

- operação comercial.

**F7**

- econômico;

- inventário;

- exceções.

**F8**

- relatórios;

- dashboards;

- notificações.

**F9**

- migração;

- integrações.

**F10**

- homologação;

- produção.

**33. MATRIZ DE RASTREABILIDADE MÍNIMA**

Todo requisito implementado deverá poder ser rastreado:

REQ-XXX

↓

REGRA-XXX

↓

ENTIDADE-XXX

↓

PROCESSO-XXX

↓

ESTADO-XXX

↓

PERMISSÃO-XXX

↓

IMPLEMENTAÇÃO

↓

TESTE-XXX

↓

EVIDÊNCIA

↓

UAT

↓

RELEASE

------------------------------------------------------------------------

**34. REGRA PARA O LOVABLE**

Cada solicitação de implementação ao Lovable deverá possuir, no mínimo:

1.  identificação da fase;

2.  identificação do requisito;

3.  escopo;

4.  entidades envolvidas;

5.  regras;

6.  estados;

7.  permissões;

8.  dependências;

9.  restrições;

10. critérios de aceite;

11. testes;

12. proibições;

13. comportamento em caso de erro;

14. requisito de auditoria;

15. condição de conclusão.

------------------------------------------------------------------------

**35. PROIBIÇÕES AO DESENVOLVIMENTO**

O desenvolvimento não deverá:

- alterar G0;

- remover auditoria;

- criar acesso cruzado;

- criar perfil não autorizado;

- criar regra financeira não definida;

- alterar máquina de estados sem aprovação;

- apagar histórico;

- modificar preço histórico;

- modificar custo histórico;

- criar estoque negativo sem regra;

- inventar dados na migração;

- criar integração não especificada;

- criar cálculo econômico paralelo;

- usar notificação como fonte de verdade;

- usar dashboard como fonte de verdade;

- usar relatório como fonte de verdade;

- contornar autorização por URL/API/exportação;

- modificar uma fase homologada sem controle de mudança.

------------------------------------------------------------------------

**36. CRITÉRIO DE “DONE”**

Uma tarefa somente será considerada **DONE** quando:

- implementação concluída;

- regra aplicada;

- autorização aplicada;

- escopo aplicado;

- estados testados;

- auditoria validada;

- exceções tratadas;

- testes concluídos;

- regressão executada quando aplicável;

- evidência registrada;

- documentação atualizada;

- UAT concluído quando exigido.

------------------------------------------------------------------------

**37. CONTROLE DE MUDANÇA**

Qualquer alteração deverá responder:

1.  O que será alterado?

2.  Por que?

3.  Qual requisito?

4.  Qual regra?

5.  Qual entidade?

6.  Qual estado?

7.  Qual permissão?

8.  Qual Tenant?

9.  Qual impacto?

10. Qual risco?

11. Quais testes?

12. Há regressão?

13. Precisa UAT?

14. Precisa autorização?

15. Precisa descongelar algum elemento?

------------------------------------------------------------------------

**38. REGRA PARA DÚVIDAS**

Quando surgir uma dúvida durante a implementação:

**Situação A — Requisito já definido**

Implementar conforme documentação.

**Situação B — Requisito possui decisão arquitetural**

Seguir a decisão existente.

**Situação C — Requisito possui pendência explícita**

Não inventar.

Registrar a pendência.

**Situação D — Dúvida sobre necessidade de UAT**

**Confirmar antes de prosseguir.**

**Situação E — Alteração de G0**

Bloquear e submeter à governança.

------------------------------------------------------------------------

**39. ORDEM OFICIAL DE IMPLEMENTAÇÃO**

A ordem recomendada passa a ser:

**F0 → F1 → F2 → F3 → F4 → F5 → F6 → F7 → F8 → F9 → F10**

Com os seguintes marcos:

**F0:** Governança  
↓  
**F1:** Fundação  
↓  
**F2:** Pessoas  
↓  
**F3:** Catálogo/Estoque  
↓  
**F4:** Loja/Pedidos  
↓  
**F5:** Financeiro  
↓  
**F6:** Operação Comercial  
↓  
**F7:** Econômico/Controle  
↓  
**F8:** Informação  
↓  
**F9:** Migração/Integração  
↓  
**F10:** Produção

------------------------------------------------------------------------

**40. ESTADO ATUAL DO PROJETO**

Após a conclusão desta matriz:

**Arquitetura**

**CONSOLIDADA**

**Requisitos**

**BASELINE V1.0**

**Roadmap**

**BASELINE V1.0**

**Matriz operacional**

**BASELINE V1.0**

**Desenvolvimento**

**PRONTO PARA PREPARAÇÃO DA F0/F1**

**Implementação comercial**

**AINDA NÃO INICIADA**

------------------------------------------------------------------------

**41. PRÓXIMO ARTEFATO**

O próximo documento operacional deverá ser:

**MATRIZ DE PERFIS, PERMISSÕES E ESCOPOS**

Ela deverá transformar os conceitos:

**Usuário → Perfil → Permissão → Escopo → Associado → Responsabilidade**

em uma matriz verificável.

Somente depois dela deverá ser fechada a especificação operacional da F1.

------------------------------------------------------------------------

**42. CONCLUSÃO**

A Matriz Operacional de Implementação passa a ser a ponte entre:

**Arquitetura → Requisitos → Roadmap → Desenvolvimento**

Ela não substitui os documentos anteriores.

Sua função é impedir que a implementação seja conduzida apenas por interpretação visual ou por tarefas isoladas.

A plataforma deverá ser construída como um sistema integrado, preservando:

- multi-tenancy;

- governança;

- segurança;

- identidade;

- associados;

- pedidos;

- itens;

- estoque;

- financeiro;

- autorização;

- venda;

- resultado;

- auditoria;

- histórico;

- integração;

- rastreabilidade.

**STATUS OFICIAL:**

**MATRIZ OPERACIONAL DE IMPLEMENTAÇÃO V1.0 — APROVADA COMO BASE DE CONTROLE DO DESENVOLVIMENTO.**

**PRÓXIMA ETAPA: MATRIZ DE PERFIS, PERMISSÕES E ESCOPOS.**
