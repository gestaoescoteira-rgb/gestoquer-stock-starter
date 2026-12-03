**MATRIZ DE PERFIS, PERMISSÕES E ESCOPOS**

**Plataforma Comercial Multi-Tenant para Grupos Escoteiros**

**Documento:** MAT-036  
**Versão:** V0.1  
**Status:** CONSOLIDAÇÃO PARA ESPECIFICAÇÃO  
**Natureza:** Documento operacional de governança, autorização e implementação  
**Base:** Arquitetura DOC-001 a DOC-042 + Documento Mestre de Requisitos V1.0 + Roadmap Mestre V1.0 + Matriz Operacional de Implementação V1.0

------------------------------------------------------------------------

**1. OBJETIVO**

Este documento estabelece a matriz conceitual e operacional de:

- perfis de acesso;

- permissões;

- escopos de atuação;

- responsabilidades;

- restrições;

- segregação de funções;

- ações críticas;

- acesso a dados operacionais, financeiros e econômicos;

- relação entre usuário, associado e responsável financeiro;

- atuação dentro e fora do Tenant;

- atuação excepcional do Root;

- controle de operações por estado.

A matriz tem como objetivo impedir que a implementação transforme simplesmente um perfil de usuário em acesso irrestrito.

A autorização deverá considerar, de forma combinada:

**Identidade + Tenant + Perfil/Função + Permissão + Escopo + Estado da operação + Condições da regra**

------------------------------------------------------------------------

**2. PRINCÍPIOS**

**2.1 Identidade não é permissão**

A existência de um usuário não significa que ele possa executar qualquer operação.

------------------------------------------------------------------------

**2.2 Perfil não é escopo**

Um usuário pode possuir determinada função, mas essa função deverá ser aplicada somente dentro do escopo autorizado.

Exemplo conceitual:

Ter permissão para solicitar não significa poder solicitar para qualquer associado.

------------------------------------------------------------------------

**2.3 Permissão não elimina regra de estado**

Mesmo que o usuário possua determinada permissão, a operação somente poderá ocorrer quando o estado da entidade permitir.

Exemplo:

Ter permissão para separar pedido não permite separar um item que ainda não foi aprovado ou liberado segundo as regras vigentes.

------------------------------------------------------------------------

**2.4 Escopo não amplia permissão**

Possuir acesso a todos os associados de um grupo não significa possuir autorização para executar operações financeiras, alterar estoque ou administrar usuários.

------------------------------------------------------------------------

**2.5 O backend deverá aplicar a autorização**

A autorização não poderá depender apenas da interface.

A mesma regra deverá ser respeitada por:

- interface;

- URL;

- consulta;

- exportação;

- operação em lote;

- importação;

- integração;

- automação;

- chamadas internas.

------------------------------------------------------------------------

**3. NÍVEIS CONCEITUAIS DE ESCOPO**

A arquitetura estabelece os seguintes níveis conceituais:

| **Código** | **Escopo** | **Conceito** |
|----|----|----|
| E0 | Próprio | Dados e operações diretamente vinculados ao próprio usuário |
| E1 | Associados vinculados | Associados para os quais o usuário possui vínculo autorizado |
| E2 | Grupo/Seção | Conjunto de associados ou operações dentro de determinada seção/grupo |
| E3 | Tenant | Todo o Tenant, dentro das permissões do usuário |
| E4 | Plataforma | Escopo global da plataforma |

**Status:** E0–E4 = **A — Arquiteturalmente consolidado**.

A atribuição definitiva de E0–E4 a cada perfil ainda depende da matriz definitiva de perfis e permissões.

------------------------------------------------------------------------

**4. DISTINÇÕES OBRIGATÓRIAS**

A implementação deverá preservar as seguintes distinções:

| **Conceito**                       | **Não deve ser confundido com** |
|------------------------------------|---------------------------------|
| Usuário                            | Associado                       |
| Usuário solicitante                | Associado                       |
| Associado                          | Responsável financeiro          |
| Perfil                             | Permissão                       |
| Permissão                          | Escopo                          |
| Escopo                             | Responsabilidade                |
| Pedido                             | Item do pedido                  |
| Item                               | Pedido                          |
| Pagamento                          | Obrigação financeira            |
| Pagamento                          | Receita                         |
| Venda                              | Pedido                          |
| Produto                            | Estoque                         |
| Custo                              | Preço de venda                  |
| Autorização de pagamento posterior | Pagamento                       |
| Entrega                            | Conclusão financeira            |
| Notificação                        | Autorização                     |
| Evidência documental               | Fato operacional                |

Essas distinções são consideradas estruturais.

------------------------------------------------------------------------

**5. PERFIS CONCEITUAIS**

Os seguintes perfis são reconhecidos pela arquitetura como candidatos à composição do modelo de autorização.

| **Código** | **Perfil**                | **Status** |
|------------|---------------------------|------------|
| P-01       | Solicitante               | A/P        |
| P-02       | Responsável por Associado | A/P        |
| P-03       | Chefe de Seção            | A/P        |
| P-04       | Responsável pelo Estoque  | A/P        |
| P-05       | Responsável Financeiro    | A/P        |
| P-06       | Administração do Grupo    | A/P        |
| P-07       | Administrador do Tenant   | C/A        |
| P-08       | Root                      | C          |
| P-09       | Break-Glass               | C/A        |

**Observação**

Os perfis acima representam a estrutura conceitual atualmente consolidada.

**A composição definitiva de perfis, permissões e vínculos ainda não está congelada.**

Portanto, a implementação não deverá presumir que cada perfil acima corresponda necessariamente a um único papel técnico.

------------------------------------------------------------------------

**6. ROOT**

**6.1 Natureza**

O Root pertence ao domínio de governança da plataforma.

Existe exatamente **um Root principal**.

O mecanismo de emergência denominado **Break-Glass** é separado da identidade Root.

------------------------------------------------------------------------

**6.2 Escopo**

O Root possui escopo conceitual:

**E4 — Plataforma**

O Root poderá, quando autorizado pelas regras de governança:

- administrar Tenants;

- administrar licenças;

- consultar dados dos Tenants;

- administrar configurações globais;

- administrar mecanismos de governança;

- administrar usuários conforme autorização;

- controlar estados de congelamento;

- acessar auditoria;

- acessar informações globais;

- assumir contexto operacional de determinado Tenant.

------------------------------------------------------------------------

**6.3 Contexto Tenant**

Quando o Root acessar um Tenant:

a identidade real do Root deverá permanecer preservada.

O sistema deverá distinguir:

**Identidade real:**

Root

**Contexto operacional:**

Tenant X

A utilização desse contexto deverá permanecer registrada na auditoria.

------------------------------------------------------------------------

**6.4 Root não significa alteração irrestrita**

O fato de o Root possuir visibilidade global não significa que toda alteração possa ser executada sem controle.

Operações críticas deverão respeitar:

- governança;

- autorização;

- auditoria;

- segregação de funções;

- eventual dupla autorização;

- zonas G0;

- controle de mudanças.

------------------------------------------------------------------------

**7. BREAK-GLASS**

O Break-Glass constitui mecanismo excepcional de emergência.

Não deverá ser tratado como perfil operacional cotidiano.

Características consolidadas:

- identidade separada;

- utilização excepcional;

- rastreabilidade;

- auditoria;

- controle de utilização;

- preservação do contexto;

- revisão posterior.

Detalhes como:

- custódia;

- mecanismo de ativação;

- duração;

- justificativa;

- dupla autorização;

- encerramento;

- revisão posterior;

permanecem **P — Pendentes de especificação**.

------------------------------------------------------------------------

**8. ADMINISTRADOR DO TENANT**

O Administrador do Tenant possui escopo conceitual:

**E3 — Tenant**

Sua atuação está limitada ao Tenant ao qual está vinculado.

Pode, conforme permissões definitivas:

- administrar usuários do Tenant;

- administrar vínculos;

- administrar configurações permitidas;

- administrar operação;

- consultar informações do Tenant;

- atuar sobre processos autorizados;

- acessar relatórios permitidos.

Não poderá:

- acessar outro Tenant;

- alterar G0;

- comprometer isolamento;

- alterar integridade da auditoria;

- modificar governança global;

- transformar-se em Root;

- criar autorização fora de seu escopo.

------------------------------------------------------------------------

**9. SOLICITANTE**

**9.1 Finalidade**

O Solicitante é o usuário que inicia uma operação comercial.

Pode:

- consultar produtos disponíveis dentro do escopo;

- selecionar associado autorizado;

- criar pedido;

- incluir itens;

- acompanhar seus pedidos;

- acompanhar situações dos itens;

- informar pagamento quando permitido;

- consultar notificações relacionadas às suas operações.

Não poderá, salvo permissão adicional:

- aprovar o próprio pedido;

- confirmar definitivamente o próprio pagamento;

- alterar estoque;

- concluir entrega;

- autorizar pagamento posterior;

- alterar custo;

- alterar resultado;

- acessar informações econômicas não autorizadas.

------------------------------------------------------------------------

**10. RESPONSÁVEL POR ASSOCIADO**

Esse perfil representa o usuário que possui vínculo operacional autorizado com determinado associado.

O vínculo poderá permitir acesso a:

- dados do associado;

- pedidos relacionados;

- obrigações financeiras relacionadas;

- pagamentos relacionados;

- histórico autorizado.

A autorização deverá ser limitada aos associados efetivamente vinculados.

Não poderá ocorrer:

autorização automática para todos os associados do Tenant.

A extensão do vínculo permanece **P/V — pendente de validação definitiva**.

------------------------------------------------------------------------

**11. CHEFE DE SEÇÃO**

O Chefe de Seção poderá possuir escopo relacionado a mais de um associado.

Esse perfil é especialmente relevante porque a arquitetura reconhece que:

um único solicitante poderá atuar em nome de diversos associados.

O acesso poderá compreender:

- associados vinculados;

- pedidos desses associados;

- acompanhamento operacional;

- solicitações;

- acompanhamento de itens;

- consultas permitidas.

O acesso financeiro e econômico deverá permanecer subordinado às permissões específicas.

O fato de possuir múltiplos associados não implica acesso financeiro global.

------------------------------------------------------------------------

**12. RESPONSÁVEL PELO ESTOQUE**

Responsabilidades conceituais:

- consultar estoque;

- consultar disponibilidade;

- analisar disponibilidade;

- registrar entradas;

- acompanhar movimentações;

- realizar separação quando autorizado;

- registrar movimentos;

- tratar reposição;

- participar de inventário;

- analisar divergências;

- realizar ajustes autorizados;

- registrar perdas/danos quando permitido.

Não deverá possuir automaticamente:

- acesso irrestrito a dados financeiros;

- acesso a custo econômico global;

- autorização de pagamento;

- administração de usuários;

- administração de Tenant.

------------------------------------------------------------------------

**13. RESPONSÁVEL FINANCEIRO**

Responsabilidades conceituais:

- consultar obrigações;

- consultar pagamentos;

- registrar pagamentos quando permitido;

- analisar comprovantes;

- confirmar pagamentos conforme autorização;

- acompanhar saldos;

- consultar consolidações financeiras autorizadas;

- tratar situações de pagamento pendente;

- acompanhar estornos/reversões conforme permissão.

O acesso financeiro deverá observar:

**Associado + escopo financeiro + Tenant + permissão específica.**

O responsável financeiro de um associado não deverá liquidar automaticamente obrigações pertencentes a outro associado.

------------------------------------------------------------------------

**14. ADMINISTRAÇÃO**

O perfil de Administração possui escopo potencialmente mais amplo dentro do Tenant.

Poderá possuir acesso a:

- gestão operacional;

- usuários;

- associados;

- estoque;

- pedidos;

- relatórios;

- indicadores;

- informações financeiras e econômicas autorizadas.

Entretanto:

Administração não equivale automaticamente a autorização para qualquer operação crítica.

A matriz definitiva deverá estabelecer quais operações exigem segregação ou dupla autorização.

------------------------------------------------------------------------

**15. MATRIZ PRELIMINAR DE ESCOPO**

| **Perfil**                | **E0** | **E1** | **E2** | **E3** | **E4** |
|---------------------------|--------|--------|--------|--------|--------|
| Solicitante               | A/P    | A/P    | —      | —      | —      |
| Responsável por Associado | A/P    | A/P    | —      | —      | —      |
| Chefe de Seção            | A/P    | A/P    | A/P    | —      | —      |
| Responsável Estoque       | —      | A/P    | A/P    | A/P    | —      |
| Responsável Financeiro    | —      | A/P    | A/P    | A/P    | —      |
| Administração             | —      | A/P    | A/P    | A/P    | —      |
| Administrador Tenant      | —      | —      | —      | C/A    | —      |
| Root                      | —      | —      | —      | —      | C      |
| Break-Glass               | —      | —      | —      | —      | C/A    |

**Legenda:**

- C = Confirmado;

- A = Arquiteturalmente consolidado;

- P = Pendente;

- — = não atribuído conceitualmente.

------------------------------------------------------------------------

**16. MATRIZ DE PERMISSÕES FUNCIONAIS**

Abaixo está a estrutura de permissões que deverá ser detalhada antes da implementação definitiva.

| **Código** | **Permissão**                  | **Status**     |
|------------|--------------------------------|----------------|
| PER-001    | Consultar produtos             | A              |
| PER-002    | Consultar preços               | A              |
| PER-003    | Criar pedido                   | A              |
| PER-004    | Alterar pedido                 | A/P            |
| PER-005    | Cancelar item                  | A/P            |
| PER-006    | Consultar estoque              | A              |
| PER-007    | Registrar entrada de estoque   | A/P            |
| PER-008    | Registrar saída de estoque     | A/P            |
| PER-009    | Aprovar item                   | A              |
| PER-010    | Colocar item em reposição      | A              |
| PER-011    | Cancelar item                  | A              |
| PER-012    | Consultar obrigação financeira | A              |
| PER-013    | Informar pagamento             | A              |
| PER-014    | Analisar pagamento             | A/P            |
| PER-015    | Confirmar pagamento            | A/P            |
| PER-016    | Autorizar pagamento posterior  | A/P            |
| PER-017    | Separar item                   | A              |
| PER-018    | Registrar entrega              | A              |
| PER-019    | Registrar venda                | A              |
| PER-020    | Consultar custo                | A/P            |
| PER-021    | Consultar margem               | A/P            |
| PER-022    | Consultar resultado            | A/P            |
| PER-023    | Realizar inventário            | A              |
| PER-024    | Registrar ajuste de estoque    | A/P            |
| PER-025    | Registrar perda/dano           | A/P            |
| PER-026    | Registrar devolução            | A/P            |
| PER-027    | Registrar estorno              | A/P            |
| PER-028    | Consultar relatórios           | A              |
| PER-029    | Exportar dados                 | A/P            |
| PER-030    | Administrar usuários           | A/P            |
| PER-031    | Administrar vínculos           | A/P            |
| PER-032    | Administrar configurações      | A/P            |
| PER-033    | Administrar Tenant             | C/A            |
| PER-034    | Administrar licença            | C — Root       |
| PER-035    | Administrar governança         | C — Root       |
| PER-036    | Alterar G0                     | C/G0 protegido |
| PER-037    | Consultar auditoria            | A              |
| PER-038    | Administrar congelamentos      | C/A            |
| PER-039    | Assumir contexto Tenant        | C — Root       |
| PER-040    | Utilizar Break-Glass           | C/A            |

------------------------------------------------------------------------

**17. PERMISSÃO DE APROVAÇÃO DE PEDIDOS**

A aprovação deverá ocorrer no nível de **item**.

Isso significa que:

possuir permissão para aprovar um pedido não significa necessariamente que todos os itens do pedido estejam automaticamente aprovados.

O sistema deverá avaliar cada item individualmente.

Exemplo:

| **Item** | **Associado** | **Situação**         |
|----------|---------------|----------------------|
| A        | Associado A   | Aprovado             |
| B        | Associado A   | Aguardando reposição |
| C        | Associado B   | Cancelado            |
| D        | Associado C   | Aguardando pagamento |

O pedido permanece como agregador das situações individuais.

------------------------------------------------------------------------

**18. PERMISSÃO DE CANCELAMENTO**

O cancelamento deverá distinguir:

**Cancelamento de item**

Pode ocorrer individualmente.

Não deverá cancelar automaticamente os demais itens.

**Cancelamento do pedido**

Somente poderá ocorrer quando as condições formais permitirem.

Não deverá ser utilizado como mecanismo simplificado para cancelar um único item indisponível.

------------------------------------------------------------------------

**19. PERMISSÃO FINANCEIRA**

A autorização financeira deverá ser composta por:

Perfil + Permissão + Associado + Tenant + Operação + Estado.

Exemplo:

Um responsável financeiro autorizado para:

Associado A

não poderá utilizar essa autorização para quitar:

Associado B.

Mesmo que ambos estejam no mesmo pedido.

------------------------------------------------------------------------

**20. PAGAMENTO POSTERIOR — AUTORIZAÇÃO EXCEPCIONAL**

A autorização para permitir avanço operacional antes da conclusão financeira é distinta da confirmação do pagamento.

Portanto:

**Autorizar pagamento posterior ≠ Confirmar pagamento**

**Autorizar pagamento posterior ≠ Quitar obrigação**

**Autorizar pagamento posterior ≠ Dar baixa financeira**

**Autorizar pagamento posterior ≠ Receita**

Essa autorização deverá possuir:

- responsável;

- data;

- escopo;

- itens abrangidos;

- valor;

- condição;

- situação;

- histórico;

- justificativa quando exigida;

- auditoria.

Detalhes de alçada e mecanismo permanecem pendentes.

------------------------------------------------------------------------

**21. SEGREGAÇÃO DE FUNÇÕES**

A arquitetura estabelece como princípio que determinadas operações não devem ser automaticamente concentradas na mesma função.

Exemplos:

| **Operação**                  | **Função relacionada**  |
|-------------------------------|-------------------------|
| Solicitar                     | Solicitante             |
| Aprovar                       | Responsável autorizado  |
| Confirmar pagamento           | Responsável financeiro  |
| Autorizar pagamento posterior | Responsável autorizado  |
| Separar                       | Estoque                 |
| Entregar                      | Responsável operacional |
| Ajustar estoque               | Estoque/autorizado      |
| Administrar usuário           | Administração           |
| Governar Tenant               | Administrador Tenant    |
| Governar plataforma           | Root                    |

A separação definitiva e suas exceções ainda deverão ser especificadas.

------------------------------------------------------------------------

**22. OPERAÇÕES DE ALTO RISCO**

As seguintes operações deverão ser tratadas como críticas:

1.  criação/alteração de Tenant;

2.  alteração de administrador do Tenant;

3.  alteração de permissões;

4.  alteração de escopo;

5.  alteração de responsabilidade financeira;

6.  confirmação de pagamento;

7.  autorização de pagamento posterior;

8.  ajuste relevante de estoque;

9.  estorno;

10. alteração de configuração crítica;

11. alteração de G0;

12. acesso excepcional;

13. exportação de dados sensíveis;

14. reabertura de operação concluída;

15. operações de Break-Glass.

O mecanismo de dupla autorização para cada operação ainda não está definitivamente especificado.

------------------------------------------------------------------------

**23. DUPLA AUTORIZAÇÃO**

A arquitetura já estabelece como princípio que:

inclusão ou alteração de Administrador de Tenant exige dupla autorização.

A extensão desse mecanismo para outras operações permanece **P/V**.

Não deverá ser inventado um mecanismo técnico de dupla autorização durante a implementação.

Antes disso deverão ser definidos:

- quem solicita;

- quem autoriza;

- se são obrigatoriamente pessoas diferentes;

- validade;

- expiração;

- revogação;

- auditoria;

- comportamento em emergência;

- relação com Break-Glass.

------------------------------------------------------------------------

**24. ACESSO A RELATÓRIOS**

O acesso aos relatórios deverá respeitar:

1.  Tenant;

2.  identidade;

3.  perfil;

4.  permissão;

5.  escopo;

6.  sensibilidade;

7.  período;

8.  dimensão;

9.  nível de detalhe;

10. autorização de exportação.

Portanto:

visualizar um relatório não implica automaticamente poder exportá-lo.

Da mesma forma:

possuir acesso operacional não implica acesso econômico.

------------------------------------------------------------------------

**25. DADOS ECONÔMICOS**

Dados como:

- custo;

- Custo Médio;

- margem;

- resultado;

- custo de aquisição;

- indicadores econômicos;

deverão possuir controle de acesso próprio.

O acesso a estoque não implica automaticamente acesso ao custo.

O acesso a vendas não implica automaticamente acesso ao resultado.

------------------------------------------------------------------------

**26. ACESSO POR ITEM**

Como o pedido pode conter itens vinculados a associados diferentes, o controle de autorização poderá precisar ocorrer no nível do item.

Exemplo:

Um usuário pode possuir autorização para:

Associado A

mas não para:

Associado B.

Se ambos estiverem no mesmo pedido, a autorização deverá permitir acesso somente ao conteúdo autorizado.

Não deverá ser adotado automaticamente o princípio:

“tem acesso ao pedido inteiro porque possui acesso a um item”.

------------------------------------------------------------------------

**27. EXPORTAÇÃO**

A exportação deverá ser considerada uma operação autorizável.

A regra será:

o conjunto exportado nunca poderá ser maior que o conjunto que o usuário poderia consultar.

Além disso, poderá haver restrição adicional sobre:

- campos;

- informações econômicas;

- dados pessoais;

- dados financeiros;

- volume;

- período;

- quantidade;

- formato.

Detalhes permanecem pendentes.

------------------------------------------------------------------------

**28. ACESSO INDIRETO**

A autorização deverá impedir que um usuário contorne suas restrições por meio de:

- alteração manual de identificador;

- URL;

- filtros;

- busca;

- exportação;

- consulta em lote;

- importação;

- integração;

- notificações;

- links de documentos;

- dashboards;

- relatórios;

- chamadas automatizadas.

A autorização deverá ser revalidada no momento da operação.

------------------------------------------------------------------------

**29. CICLO DE VIDA DO USUÁRIO**

A autorização somente poderá ser exercida por usuário em situação compatível com o acesso.

Estados conceituais:

1.  Pré-cadastro;

2.  Convite enviado;

3.  Convite pendente;

4.  Convite aceito;

5.  Aguardando ativação;

6.  Ativo;

7.  Suspenso;

8.  Inativo;

9.  Encerrado.

Usuário inativo ou suspenso não deverá manter acesso operacional normal.

O histórico das alterações deverá permanecer preservado.

------------------------------------------------------------------------

**30. VÍNCULO COM ASSOCIADO**

O vínculo:

Usuário → Associado

deverá ser independente da identidade do usuário.

Alterar o vínculo não deverá criar uma nova identidade.

Exemplo:

Um chefe poderá passar de:

Associado A + Associado B

para:

Associado B + Associado C.

A alteração deverá preservar histórico.

------------------------------------------------------------------------

**31. RESPONSÁVEL FINANCEIRO**

O responsável financeiro poderá ser diferente de:

- solicitante;

- associado;

- chefe de seção;

- aprovador;

- responsável pelo estoque;

- responsável pela entrega;

- administrador.

Essa distinção é estrutural e deverá ser preservada no modelo de autorização.

------------------------------------------------------------------------

**32. MATRIZ DE OPERAÇÕES CRÍTICAS**

| **Operação** | **Perfil potencial** | **Escopo** | **Controle adicional** |
|----|----|----|----|
| Criar pedido | Solicitante | E0/E1 | Estado |
| Aprovar item | Autorizado | E1/E2/E3 | Estado |
| Cancelar item | Autorizado | E1/E2/E3 | Justificativa conforme regra |
| Confirmar pagamento | Financeiro | E1/E2/E3 | Estado/evidência |
| Autorizar pagamento posterior | Autorizado | Conforme alçada | Auditoria |
| Separar | Estoque | E2/E3 | Estado |
| Entregar | Operacional | E2/E3 | Estado/evidência |
| Ajustar estoque | Estoque autorizado | E2/E3 | Motivo/auditoria |
| Estornar | Financeiro/autorizado | Conforme escopo | Controle adicional |
| Exportar econômico | Autorizado | Conforme escopo | Autorização específica |
| Alterar administrador | Admin/Root | E3/E4 | Dupla autorização |
| Alterar G0 | Root/Governança | E4 | Processo excepcional |
| Break-Glass | Emergência | E4 | Controle excepcional |

------------------------------------------------------------------------

**33. REGRA DE DECISÃO DE AUTORIZAÇÃO**

Toda operação deverá responder conceitualmente:

**1. Quem?**

Qual identidade está executando?

**2. Onde?**

Em qual Tenant/contexto?

**3. O quê?**

Qual entidade será afetada?

**4. Qual operação?**

Qual ação está sendo solicitada?

**5. Qual permissão?**

O usuário possui autorização funcional?

**6. Qual escopo?**

A entidade está dentro do escopo?

**7. Qual estado?**

A entidade permite a transição?

**8. Quais condições?**

Existem requisitos adicionais?

**9. É operação crítica?**

Existe necessidade de autorização adicional?

**10. Deve auditar?**

Qual registro deverá ser produzido?

------------------------------------------------------------------------

**34. REGRA FUNDAMENTAL**

Nenhuma operação deverá ser autorizada apenas porque:

“o usuário possui o perfil”.

A autorização deverá ser composta.

Modelo conceitual:

**ALLOW = Identidade válida + Tenant válido + Perfil válido + Permissão válida + Escopo válido + Estado válido + Condições válidas**

------------------------------------------------------------------------

**35. G0 — ELEMENTOS PROTEGIDOS**

Nenhuma matriz operacional de usuário poderá permitir alteração normal de:

- identidade Root;

- multitenancy;

- isolamento entre Tenants;

- integridade da auditoria;

- mecanismo de governança;

- identidade de Tenant;

- controle de versão;

- integridade do histórico;

- mecanismo de congelamento;

- elementos classificados como G0.

Qualquer alteração deverá seguir processo excepcional de governança.

------------------------------------------------------------------------

**36. IMPLEMENTAÇÃO**

A implementação deverá seguir a seguinte ordem conceitual:

1.  identidade;

2.  Tenant;

3.  vínculo usuário-Tenant;

4.  perfil;

5.  permissão;

6.  escopo;

7.  vínculo com associado;

8.  responsabilidade;

9.  estado;

10. autorização da operação;

11. auditoria.

Não deverá ser criada autorização diretamente na interface sem correspondente regra de domínio.

------------------------------------------------------------------------

**37. TESTES MÍNIMOS**

Deverão ser previstos testes para:

**T01**

Usuário autorizado acessa operação autorizada.

**T02**

Usuário não autorizado é impedido.

**T03**

Usuário autorizado fora do escopo é impedido.

**T04**

Usuário autorizado tenta operar estado incompatível.

**T05**

Usuário acessa pedido com múltiplos associados e recebe somente os dados autorizados.

**T06**

Usuário financeiro tenta liquidar obrigação de associado fora de seu escopo.

**T07**

Usuário operacional tenta acessar custo sem autorização.

**T08**

Usuário tenta exportar informação além de seu escopo.

**T09**

Usuário tenta contornar restrição por URL/identificador.

**T10**

Root acessa Tenant mantendo identidade Root registrada.

**T11**

Break-Glass gera auditoria específica.

**T12**

Usuário suspenso tenta acessar operação.

**T13**

Alteração de administrador exige controle adicional definido pela governança.

**T14**

Alteração de escopo preserva histórico.

**T15**

Alteração de permissão preserva histórico.

------------------------------------------------------------------------

**38. PENDÊNCIAS QUE NÃO DEVEM SER INVENTADAS**

Permanecem explicitamente pendentes:

1.  catálogo definitivo de perfis;

2.  catálogo definitivo de permissões;

3.  relação perfil → permissão;

4.  relação perfil → escopo;

5.  múltiplos Tenants por usuário;

6.  delegação;

7.  substituição temporária;

8.  responsabilidade financeira;

9.  alçadas;

10. dupla autorização;

11. limites de aprovação;

12. limites de pagamento posterior;

13. regras de exportação;

14. regras econômicas;

15. retenção de autorização;

16. Break-Glass;

17. autenticação;

18. MFA;

19. sessões;

20. recuperação de credenciais.

Nenhum desses pontos deverá ser decidido implicitamente pela implementação.

------------------------------------------------------------------------

**39. RELAÇÃO COM O ROADMAP**

A matriz será utilizada principalmente nas fases:

**F1 — Fundação da Plataforma**

- Tenant;

- identidade;

- autorização;

- escopo;

- Root;

- auditoria.

**F2 — Cadastros Estruturais**

- usuários;

- associados;

- vínculos;

- perfis.

**F3 — Catálogo, Preços e Estoque**

- permissões operacionais;

- estoque;

- custos.

**F4 — Loja e Pedidos**

- solicitantes;

- associados;

- aprovação;

- cancelamento;

- escopo por item.

**F5 — Financeiro Operacional**

- obrigações;

- pagamentos;

- responsáveis financeiros;

- autorização excepcional.

**F6 — Operação Comercial**

- separação;

- entrega;

- venda.

**F7 — Econômico**

- custo;

- margem;

- resultado.

**F8 — Informação**

- relatórios;

- dashboards;

- exportação.

------------------------------------------------------------------------

**40. CRITÉRIO DE PRONTO**

A matriz somente será considerada **DEFINITIVA** quando houver:

- perfis formalmente definidos;

- permissões formalmente definidas;

- escopos formalmente definidos;

- vínculos definidos;

- responsabilidades definidas;

- segregação de funções definida;

- operações críticas classificadas;

- dupla autorização definida quando necessária;

- regras de exportação definidas;

- regras financeiras compatíveis;

- regras econômicas compatíveis;

- testes de autorização definidos;

- auditoria definida;

- homologação realizada quando aplicável.

------------------------------------------------------------------------

**41. CLASSIFICAÇÃO DO DOCUMENTO**

| **Elemento** | **Situação** |
|----|----|
| Estrutura de autorização | **A — Consolidada** |
| E0–E4 | **A — Consolidado** |
| Root | **C — Confirmado** |
| Break-Glass | **C/A — Confirmado como conceito; detalhes pendentes** |
| Administrador Tenant | **C/A** |
| Perfis operacionais | **A/P** |
| Permissões | **A/P** |
| Escopos por perfil | **A/P** |
| Segregação | **A/P** |
| Dupla autorização | **A/P** |
| Responsabilidade financeira | **A/P** |
| Exportação | **A/P** |
| Autorização posterior | **A/P** |
| Testes | **A** |
| Implementação definitiva | **P — depende da consolidação** |

------------------------------------------------------------------------

**42. DECISÕES DE GOVERNANÇA**

**D036-001**

Identidade, perfil, permissão, escopo e responsabilidade permanecem conceitos distintos.

**D036-002**

O acesso deverá ser controlado no backend, e não somente pela interface.

**D036-003**

Tenant permanece limite estrutural de isolamento.

**D036-004**

Root permanece com escopo global de plataforma.

**D036-005**

Root mantém sua identidade real ao assumir contexto Tenant.

**D036-006**

Break-Glass permanece separado do Root.

**D036-007**

Pedido permanece agregador e Item permanece unidade operacional de autorização.

**D036-008**

A autorização financeira deverá respeitar o Associado.

**D036-009**

Acesso operacional não implica acesso econômico.

**D036-010**

Exportação constitui operação sujeita a autorização.

**D036-011**

Mudança de vínculo não cria nova identidade de usuário.

**D036-012**

Alterações de permissão e escopo devem permanecer historicamente rastreáveis.

**D036-013**

Operações críticas deverão possuir controle adicional quando definido pela governança.

**D036-014**

A alteração de Administrador de Tenant permanece sujeita a dupla autorização.

**D036-015**

Nenhuma pendência desta matriz deverá ser decidida implicitamente pelo Lovable.

------------------------------------------------------------------------

**43. PRÓXIMO ARTEFATO**

Após esta matriz, a próxima consolidação operacional deverá ser:

**Matriz de Estados, Transições, Permissões e Condições**

Ela deverá cruzar, em uma única estrutura:

**Estado atual → ação → perfil → permissão → escopo → condição → novo estado → auditoria → teste → UAT**

Essa matriz será particularmente importante porque a plataforma não possui apenas controle de acesso; possui **controle de acesso dependente do estado da operação**.

------------------------------------------------------------------------

**STATUS**

**MATRIZ DE PERFIS, PERMISSÕES E ESCOPOS — V0.1**

**Situação:** CONSOLIDADA PARA ESPECIFICAÇÃO

**Não autoriza implementação irrestrita.**

A matriz deverá ser refinada antes do congelamento da autorização definitiva e utilizada como base para a matriz de estados/transições e para os testes de autorização.

**Princípio de continuidade:** não inventar as pendências; consolidar somente aquilo que já foi definido e encaminhar decisões abertas para validação formal.
