**DOCUMENTO MESTRE DE REQUISITOS**

**Requisitos de Negócio e Requisitos de Sistema**

**Produto:** Plataforma Comercial Multi-Tenant para Grupos Escoteiros  
**Ambiente de desenvolvimento:** Lovable  
**Versão:** 1.0 — Consolidação para Início do Desenvolvimento  
**Status:** BASELINE DE REQUISITOS — APROVADO PARA DESENVOLVIMENTO CONTROLADO  
**Base documental:** DOC-001 a DOC-042  
**Natureza:** Documento consolidado de requisitos  
**Escopo:** Negócio, sistema, regras, segurança, governança, dados, operação, integrações e requisitos não funcionais

------------------------------------------------------------------------

**1. FINALIDADE DO DOCUMENTO**

Este documento consolida os requisitos de negócio e de sistema definidos durante a fase de descoberta, concepção e revisão arquitetural da plataforma.

Seu objetivo é estabelecer uma **fonte única de referência para o desenvolvimento**, evitando que decisões já tomadas sejam reinterpretadas, duplicadas ou alteradas durante a implementação.

O documento deve ser utilizado como referência para:

- desenvolvimento;

- configuração;

- especificação funcional;

- criação das interfaces;

- modelagem dos dados;

- implementação dos fluxos;

- testes;

- homologação;

- controle de mudanças;

- validação de regressão;

- evolução futura do produto.

O presente documento **não constitui autorização para alterar decisões arquiteturais já consolidadas**.

Também não autoriza o desenvolvimento a inventar decisões ainda pendentes.

------------------------------------------------------------------------

**2. RELAÇÃO COM A ARQUITETURA EXISTENTE**

Este documento consolida os requisitos derivados dos documentos:

**DOC-001 a DOC-042.**

A arquitetura conceitual anteriormente estabelecida permanece como referência.

Este documento:

1.  não cria um DOC-043;

2.  não substitui os documentos arquiteturais;

3.  não cria uma nova arquitetura;

4.  não altera decisões confirmadas;

5.  transforma a arquitetura consolidada em requisitos utilizáveis pelo desenvolvimento;

6.  identifica decisões ainda pendentes;

7.  estabelece os limites dentro dos quais o desenvolvimento pode ocorrer.

A arquitetura permanece como fundamento.

Os requisitos constituem a camada de especificação utilizada para implementação, testes e homologação.

------------------------------------------------------------------------

**3. CLASSIFICAÇÃO DOS REQUISITOS**

Cada requisito deve ser interpretado conforme sua situação.

**C — CONFIRMADO**

Decisão expressamente estabelecida.

Não deve ser alterada durante o desenvolvimento sem processo formal de mudança.

**A — CONSOLIDADO ARQUITETURALMENTE**

Decisão suficientemente definida pela arquitetura e que deve orientar a implementação.

**P — PENDENTE**

Ainda depende de definição específica.

O desenvolvimento não deve inventar uma solução definitiva para esse requisito.

**V — VALIDAÇÃO**

A estrutura está definida, mas necessita validação funcional, operacional ou de homologação.

------------------------------------------------------------------------

**4. VISÃO DO PRODUTO**

A plataforma será um sistema comercial multi-tenant destinado a organizações, inicialmente com foco em Grupos Escoteiros, para administrar:

- cadastro de produtos;

- catálogo;

- imagens;

- preços;

- aquisições;

- custos;

- estoque;

- pedidos;

- associados;

- pagamentos;

- autorizações;

- separação;

- entrega;

- vendas;

- receitas;

- custos;

- resultados;

- relatórios;

- inventários;

- ajustes;

- documentos e comprovantes;

- notificações;

- auditoria;

- integrações futuras;

- migração de dados históricos.

O sistema substituirá processos atualmente realizados principalmente por planilhas.

A plataforma deverá ser concebida como **produto comercial**, e não como aplicação exclusiva de um único Grupo Escoteiro.

------------------------------------------------------------------------

**5. PRINCÍPIOS FUNDAMENTAIS**

**RN-001 — Multi-tenancy**

O sistema deverá ser multi-tenant.

Cada Tenant deverá possuir isolamento de seus dados, usuários, configurações, operações e informações.

Um Tenant não poderá acessar dados de outro Tenant por meios normais de operação.

------------------------------------------------------------------------

**RN-002 — Governança central**

A plataforma possuirá uma camada de governança central.

Deverá existir:

- um único Root;

- uma conta de emergência Break-Glass separada;

- administração de Tenants;

- controle de licenças;

- configurações globais;

- auditoria;

- governança;

- controle de mudanças;

- estados de congelamento;

- mecanismos de controle de usuários privilegiados.

------------------------------------------------------------------------

**RN-003 — Root**

O Root poderá, dentro das autorizações estabelecidas:

- visualizar Tenants;

- criar Tenants;

- ativar Tenants;

- inativar Tenants;

- administrar licenças;

- administrar configurações globais;

- administrar parâmetros globais;

- administrar usuários autorizados;

- reenviar mecanismos de alteração de senha;

- consultar utilização;

- consultar auditoria;

- administrar governança;

- controlar estados de congelamento;

- acessar contexto de Tenant quando autorizado;

- visualizar dados sensíveis de Tenant quando permitido pela governança.

A capacidade de visualizar não implica automaticamente capacidade de alterar.

------------------------------------------------------------------------

**RN-004 — Contexto de Tenant assumido pelo Root**

Quando o Root acessar um Tenant:

- a identidade real do Root deverá permanecer preservada;

- o Tenant assumido deverá ser identificável;

- a operação deverá ser auditável;

- a operação não poderá parecer ter sido executada por um usuário comum daquele Tenant.

------------------------------------------------------------------------

**RN-005 — Break-Glass**

Deverá existir mecanismo separado de emergência.

Seu uso será excepcional e deverá ser:

- controlado;

- rastreável;

- auditado;

- justificável.

Os detalhes técnicos e operacionais do mecanismo permanecem pendentes.

------------------------------------------------------------------------

**6. ZONAS DE GOVERNANÇA**

A arquitetura estabelece zonas de proteção.

**G0 — Estrutural crítica**

Inclui, entre outros:

- identidade Root;

- multi-tenancy;

- isolamento de dados;

- modelo fundamental de autorização;

- auditoria;

- integridade da auditoria;

- Break-Glass;

- identificação de Tenant;

- governança de mudanças;

- controle de versão.

Elementos G0 não poderão ser modificados pelo desenvolvimento normal.

------------------------------------------------------------------------

**G1 — Governança elevada**

Alterações somente mediante autorização formal.

------------------------------------------------------------------------

**G2 — Regras estruturais parametrizáveis**

Podem admitir configuração controlada.

------------------------------------------------------------------------

**G3 — Operação do Tenant**

Configurável dentro dos limites da plataforma.

------------------------------------------------------------------------

**G4 — Preferências**

Configurações de menor impacto estrutural.

------------------------------------------------------------------------

**7. PAPÉIS CONCEITUAIS DO SISTEMA**

O sistema deverá distinguir, conceitualmente:

- Usuário;

- Perfil;

- Permissão;

- Escopo;

- Associado;

- Solicitante;

- Responsável financeiro;

- Aprovador;

- Responsável pelo estoque;

- Responsável pela separação;

- Responsável pela entrega;

- Administrador do Tenant;

- Root;

- Break-Glass.

Esses conceitos não deverão ser fundidos artificialmente.

------------------------------------------------------------------------

**8. USUÁRIO ≠ ASSOCIADO**

Um usuário do sistema não representa necessariamente o associado escotista.

O sistema deverá permitir:

**Usuário → um ou vários Associados autorizados**, conforme seu escopo.

Exemplo conceitual:

Um chefe de seção poderá possuir autorização para operar vários associados.

Um responsável por um escotista poderá possuir autorização restrita ao associado correspondente.

Os perfis definitivos ainda deverão ser especificados.

------------------------------------------------------------------------

**9. SOLICITANTE ≠ ASSOCIADO**

O usuário que realiza o pedido não necessariamente será a pessoa que receberá ou utilizará o produto.

Cada item do pedido deverá identificar o associado correspondente.

Assim:

**Solicitante ≠ Associado**

Essa distinção é obrigatória.

------------------------------------------------------------------------

**10. RESPONSÁVEL FINANCEIRO**

O responsável financeiro poderá ser diferente de:

- solicitante;

- associado;

- aprovador;

- responsável pelo estoque;

- responsável pela entrega.

A responsabilidade financeira deverá ser preservada historicamente.

O sistema não deverá presumir que o solicitante seja automaticamente o responsável financeiro.

------------------------------------------------------------------------

**11. PRODUTO**

O sistema deverá permitir:

- cadastro de produtos;

- nome;

- categoria;

- agrupamento;

- ramo/seção quando aplicável;

- imagens;

- situação ativa/inativa;

- informações comerciais;

- informações necessárias ao estoque;

- histórico.

Os agrupamentos atualmente observados nas planilhas, como:

- Chefia;

- Escoteiro;

- Lobinho;

- Pioneiro;

- Sênior;

- Todos;

são evidências do processo atual e não deverão ser tratados como valores estruturais imutáveis.

Deverão ser configuráveis por Tenant dentro das regras da plataforma.

------------------------------------------------------------------------

**12. PRODUTO ≠ ESTOQUE**

O cadastro do produto não representa automaticamente sua quantidade em estoque.

O sistema deverá separar:

**Produto**

de

**Estoque**

e de:

**Movimentação de estoque.**

------------------------------------------------------------------------

**13. PREÇOS**

O sistema deverá distinguir:

1.  preço atual;

2.  histórico de preços;

3.  preço efetivamente praticado;

4.  preço aplicado ao item do pedido;

5.  preço efetivo da venda.

O preço atual não poderá alterar retroativamente uma venda ou pedido histórico.

Cada item de pedido deverá preservar o preço efetivamente aplicado.

A venda deverá preservar o preço efetivamente praticado.

O sistema deverá permitir historicamente situações em que:

- o preço seja diferente em períodos diferentes;

- o mesmo produto tenha preços diferentes no mesmo período quando uma regra futura autorizá-lo;

- exista desconto;

- exista preço excepcional autorizado.

A origem do preço ainda deverá ser detalhada.

------------------------------------------------------------------------

**14. CUSTO**

O sistema deverá distinguir:

**Custo de aquisição ≠ preço de venda ≠ receita ≠ resultado.**

Os custos de aquisição deverão ser preservados historicamente.

A metodologia de valorização de estoque definida é:

**CUSTO MÉDIO**

O sistema deverá utilizar o Custo Médio como metodologia de valorização do estoque.

Conceitualmente:

**Custo Médio = Valor total do estoque / Quantidade total considerada**

Exemplo consolidado:

20 unidades × R\$ 30,00 = R\$ 600,00

30 unidades × R\$ 35,00 = R\$ 1.050,00

Total:

50 unidades = R\$ 1.650,00

Custo Médio = R\$ 33,00.

Posteriormente:

10 unidades × R\$ 40,00 = R\$ 400,00

Novo estoque:

60 unidades = R\$ 2.050,00

Novo Custo Médio:

R\$ 34,1667 aproximadamente.

A precisão e o arredondamento ainda deverão ser definidos.

------------------------------------------------------------------------

**15. ESTOQUE**

O sistema deverá controlar:

- entradas;

- saídas;

- saldo;

- estoque físico;

- estoque disponível;

- estoque comprometido;

- separação;

- entrega;

- bloqueios;

- perdas;

- danos;

- ajustes;

- inventários;

- devoluções.

O saldo deverá ser consequência dos movimentos registrados.

Não deverá existir alteração silenciosa de saldo.

------------------------------------------------------------------------

**16. DISPONIBILIDADE**

Conceitualmente:

**Estoque disponível = estoque físico utilizável − quantidade comprometida**

A regra definitiva de reserva/comprometimento ainda está pendente.

------------------------------------------------------------------------

**17. AQUISIÇÃO**

O sistema deverá permitir controlar:

- aquisição;

- fornecedor, quando aplicável;

- custo de aquisição;

- recebimento;

- recebimento parcial;

- divergência;

- entrada em estoque;

- histórico de custos.

A aquisição não deverá ser confundida com:

- recebimento;

- pagamento;

- entrada efetiva no estoque;

- venda.

------------------------------------------------------------------------

**18. RECEBIMENTO**

O recebimento poderá ser:

- integral;

- parcial;

- divergente.

O sistema deverá preservar:

- quantidade adquirida;

- quantidade recebida;

- divergências;

- responsável;

- data;

- documentação/evidência quando existente.

------------------------------------------------------------------------

**19. PEDIDO**

O pedido será um **agregador comercial e operacional**.

Um pedido poderá possuir vários itens.

Cada item poderá possuir ciclo de vida próprio.

Portanto:

**Pedido ≠ Item do Pedido**

e:

**Pedido não possui necessariamente um único estado operacional uniforme.**

------------------------------------------------------------------------

**20. ITEM DO PEDIDO**

Cada item deverá possuir, no mínimo conceitualmente:

- identificação;

- produto;

- quantidade;

- preço aplicado;

- associado;

- situação operacional;

- situação financeira;

- histórico;

- eventos;

- autorizações aplicáveis.

------------------------------------------------------------------------

**21. PEDIDO MULTIASSOCIADO**

Um mesmo pedido poderá conter itens destinados a associados diferentes.

Exemplo:

| **Item** | **Associado** | **Situação**         |
|----------|---------------|----------------------|
| A        | Associado A   | Em separação         |
| B        | Associado A   | Aguardando reposição |
| C        | Associado B   | Cancelado            |
| D        | Associado C   | Aguardando pagamento |

Essa situação deverá ser suportada sem transformar o pedido em uma única operação indivisível.

------------------------------------------------------------------------

**22. APROVAÇÃO PARCIAL**

O sistema deverá permitir aprovação por item.

Um item indisponível não deverá obrigatoriamente impedir os demais de prosseguir.

Assim:

- Item A → aprovado;

- Item B → aguardando reposição;

- Item C → cancelado;

- Item D → aguardando pagamento.

O pedido não deverá ser automaticamente cancelado porque um item não pode prosseguir.

------------------------------------------------------------------------

**23. AGUARDANDO REPOSIÇÃO**

O item poderá permanecer aguardando reposição.

Esse estado deverá representar uma situação operacional real.

A existência de estoque futuro não deverá ser presumida.

Quando houver condição de atendimento, o item poderá ser reanalisado.

------------------------------------------------------------------------

**24. CANCELAMENTO DE ITEM**

Um item poderá ser cancelado individualmente.

O cancelamento de um item não deverá cancelar automaticamente os demais.

A decisão deverá ser registrada e auditada.

------------------------------------------------------------------------

**25. CANCELAMENTO DO PEDIDO**

O pedido somente deverá ser integralmente cancelado mediante condição formal.

Uma indisponibilidade isolada de um item não constitui motivo automático para cancelamento do pedido inteiro.

Uma condição possível é que todos os itens estejam cancelados ou que nenhuma parte do pedido possa prosseguir, observadas as regras definitivas.

------------------------------------------------------------------------

**26. MÁQUINA DE ESTADOS DO ITEM**

Estados conceituais consolidados:

1.  Rascunho;

2.  Solicitado;

3.  Em análise;

4.  Aprovado;

5.  Aguardando reposição;

6.  Cancelado;

7.  Aguardando pagamento;

8.  Parcialmente pago;

9.  Liberado excepcionalmente;

10. Em separação;

11. Separado;

12. Em entrega;

13. Entregue;

14. Pendente de pagamento;

15. Concluído.

Nem todo fato deverá necessariamente ser transformado em um único estado.

Situações financeiras e operacionais poderão possuir dimensões distintas para evitar explosão combinatória de estados.

------------------------------------------------------------------------

**27. FLUXO NORMAL**

Fluxo conceitual:

**Rascunho → Solicitado → Em análise → Aprovado → Aguardando pagamento → Em separação → Separado → Em entrega → Entregue → Concluído**

**28. PAGAMENTO**

O sistema deverá inicialmente suportar meios como:

- depósito;

- transferência;

- PIX.

O pagamento deverá possuir ciclo próprio.

Deverão ser distinguidos:

- obrigação financeira;

- pagamento informado;

- comprovante;

- análise;

- confirmação;

- pagamento parcial;

- saldo;

- quitação.

**Pagamento informado ≠ pagamento confirmado.**

------------------------------------------------------------------------

**29. PAGAMENTO PARCIAL**

O sistema deverá suportar pagamentos parciais.

Conceitualmente:

**Saldo = Valor devido − pagamentos válidos**

O pagamento parcial não deverá ser tratado como quitação integral.

------------------------------------------------------------------------

**30. OBRIGAÇÃO FINANCEIRA**

A obrigação financeira deverá ser individualizável por associado.

Um mesmo associado poderá possuir obrigações decorrentes de:

- diferentes pedidos;

- diferentes itens;

- diferentes períodos;

- diferentes operações.

O modelo definitivo de consolidação da obrigação ainda deverá ser especificado.

------------------------------------------------------------------------

**31. RESPONSABILIDADE FINANCEIRA**

A pessoa responsável financeiramente poderá ser diferente do solicitante.

O acesso financeiro deverá considerar:

- Tenant;

- usuário;

- perfil;

- permissão;

- escopo;

- associado;

- responsabilidade financeira.

Um usuário autorizado a operar um associado não deverá automaticamente ter acesso financeiro a todos os associados.

------------------------------------------------------------------------

**32. AUTORIZAÇÃO PARA PAGAMENTO POSTERIOR**

Foi definida uma operação especial:

**Autorização de Liberação para Pagamento Posterior**

Essa autorização permitirá que uma operação avance operacionalmente mesmo sem pagamento financeiro totalmente concluído.

Exemplo:

**Aprovado → Aguardando pagamento → Autorização → Liberado excepcionalmente → Em separação → Separado → Em entrega → Pendente de pagamento → Pagamento finalizado → Concluído**

------------------------------------------------------------------------

**33. AUTORIZAÇÃO ≠ PAGAMENTO**

A autorização:

- não representa pagamento;

- não reduz automaticamente o saldo;

- não quita obrigação;

- não representa perdão;

- não representa necessariamente operação jurídica de crédito;

- não altera a obrigação financeira.

Ela é uma autorização operacional excepcional para permitir avanço controlado.

Sua natureza jurídica/contábil definitiva permanece pendente.

------------------------------------------------------------------------

**34. CONTROLE DA AUTORIZAÇÃO**

A autorização deverá possuir, conceitualmente:

- responsável;

- data;

- escopo;

- itens abrangidos;

- valor;

- condição;

- situação;

- histórico;

- validade, quando aplicável;

- eventual limite;

- justificativa;

- auditoria.

Estados conceituais:

- Solicitada;

- Em análise;

- Autorizada;

- Negada;

- Utilizada;

- Expirada;

- Cancelada;

- Encerrada.

------------------------------------------------------------------------

**35. SEPARAÇÃO**

A separação deverá ser independente de:

- pagamento;

- entrega;

- venda;

- baixa patrimonial.

Poderá existir separação parcial.

Cada item deverá ser validado conforme seu estado, autorização e disponibilidade.

------------------------------------------------------------------------

**36. ENTREGA**

A entrega poderá ser parcial.

A entrega não implica necessariamente conclusão financeira.

Portanto:

**Entregue ≠ Quitado ≠ Concluído**

Um item poderá estar entregue e ainda possuir saldo financeiro pendente.

------------------------------------------------------------------------

**37. BAIXA DE ESTOQUE**

A baixa de estoque será tratada como evento patrimonial/operacional distinto.

Não deverá ser confundida automaticamente com:

- separação;

- entrega;

- venda;

- pagamento.

O momento exato da baixa ainda deverá ser formalmente definido.

------------------------------------------------------------------------

**38. VENDA**

A venda deverá ser registrada como conceito distinto do pedido.

Portanto:

**Pedido ≠ Venda**

A venda deverá ocorrer somente para itens efetivamente vendidos.

Deverá preservar:

- produto;

- quantidade;

- preço efetivo;

- data;

- custo aplicável;

- relação com o item de origem;

- histórico.

------------------------------------------------------------------------

**39. RECEITA**

A receita deverá ser tratada separadamente de:

- pedido;

- venda;

- pagamento.

Portanto:

**Pagamento ≠ Receita automaticamente.**

A regra definitiva de reconhecimento da receita permanece pendente.

------------------------------------------------------------------------

**40. RESULTADO**

Conceitualmente:

**Resultado = Receita − Custos**

A definição contábil/econômica completa do reconhecimento permanece pendente.

Os cálculos deverão utilizar os dados oficiais de custo e receita, evitando cálculos paralelos.

------------------------------------------------------------------------

**41. DEVOLUÇÕES**

O sistema deverá suportar devoluções.

Uma devolução poderá ser:

- total;

- parcial.

O produto devolvido não deverá ser automaticamente disponibilizado.

Poderá ser:

- disponibilizado;

- bloqueado;

- enviado para inspeção;

- classificado como danificado;

- destinado a descarte;

- tratado por outra regra futura.

------------------------------------------------------------------------

**42. ESTORNOS**

O estorno deverá preservar o fato original.

Não deverá apagar a operação anterior.

Deverá registrar:

- evento original;

- evento de reversão;

- responsável;

- data;

- motivo;

- impacto;

- eventual autorização.

------------------------------------------------------------------------

**43. AJUSTES**

Ajustes não deverão apagar movimentos anteriores.

Deverão gerar novo evento/movimento.

Isso se aplica a:

- estoque;

- financeiro;

- cadastro;

- preços;

- associados;

- operações;

- inventários.

------------------------------------------------------------------------

**44. INVENTÁRIO**

O sistema deverá suportar:

- inventário total;

- inventário parcial;

- inventário por categoria;

- inventário por localização, se aplicável;

- inventário extraordinário.

Fluxo conceitual:

**Abertura → Contagem → Comparação → Divergência → Análise → Classificação → Ajuste → Novo saldo → Encerramento**

------------------------------------------------------------------------

**45. DIVERGÊNCIA DE ESTOQUE**

Uma divergência não deverá ser automaticamente classificada como perda.

Poderá resultar de:

- erro de contagem;

- movimento não registrado;

- movimento duplicado;

- baixa incorreta;

- entrada não registrada;

- perda;

- dano;

- extravio;

- devolução não registrada;

- erro cadastral;

- erro operacional.

A causa deverá ser analisada.

------------------------------------------------------------------------

**46. PERDAS E DANOS**

O sistema deverá distinguir:

- perda;

- dano;

- ajuste;

- divergência;

- devolução;

- descarte.

O tratamento econômico de cada situação ainda deverá ser especificado.

------------------------------------------------------------------------

**47. RELATÓRIOS**

Os relatórios deverão ser derivados dos dados oficiais dos respectivos domínios.

Relatórios não deverão constituir fonte paralela da verdade.

Deverão existir conceitualmente:

**R1 — Operacionais**

- pedidos;

- itens;

- estoque;

- entregas;

- associados;

- reposições.

**R2 — Gerenciais**

- desempenho;

- volumes;

- movimentações;

- acompanhamento operacional.

**R3 — Financeiros**

- obrigações;

- pagamentos;

- saldos;

- pendências.

**R4 — Econômicos**

- vendas;

- receitas;

- custos;

- margem;

- resultado.

**R5 — Governança**

- usuários;

- acessos;

- auditoria;

- mudanças;

- Tenants;

- licenças;

- governança.

------------------------------------------------------------------------

**48. ACESSO A RELATÓRIOS**

O acesso deverá considerar:

- perfil;

- permissão;

- escopo;

- Tenant;

- associado;

- função;

- sensibilidade da informação.

A autorização deverá controlar:

1.  acesso ao relatório;

2.  dados retornados;

3.  nível de detalhe;

4.  agregação;

5.  exportação.

Não basta ocultar o menu.

A autorização deverá ser efetiva também no acesso aos dados.

------------------------------------------------------------------------

**49. INFORMAÇÕES ECONÔMICAS**

Informações como:

- custo;

- margem;

- resultado;

- valor de aquisição;

- rentabilidade;

poderão possuir nível de acesso superior ao de informações operacionais.

A matriz definitiva de autorização permanece pendente.

------------------------------------------------------------------------

**50. EXPORTAÇÕES**

Exportar dados deverá ser considerado operação sujeita a autorização.

A exportação deverá respeitar exatamente o mesmo escopo permitido na consulta.

Não poderá ser utilizada para contornar:

- isolamento de Tenant;

- permissões;

- escopos;

- proteção financeira;

- auditoria.

------------------------------------------------------------------------

**51. PESQUISA E FILTROS**

A pesquisa deverá apenas localizar informações às quais o usuário já tenha autorização de acesso.

Regra fundamental:

**Pesquisa não concede acesso.**

Filtros não poderão ampliar o escopo.

A autorização deverá ser aplicada no backend/camada de dados, e não apenas na interface.

------------------------------------------------------------------------

**52. DASHBOARDS**

Dashboards serão camadas de apresentação.

Não serão fonte de verdade.

Não deverão criar regras paralelas.

Indicadores deverão possuir definição formal contendo, quando aplicável:

- nome;

- objetivo;

- fonte;

- fórmula;

- unidade;

- período;

- dimensões;

- filtros;

- atualização;

- acesso;

- limitações;

- versão.

------------------------------------------------------------------------

**53. NOTIFICAÇÕES**

O sistema deverá distinguir:

**Evento ≠ Notificação ≠ Mensagem ≠ Ação do usuário**

Notificações poderão informar:

- novo pedido;

- aprovação;

- cancelamento;

- reposição;

- pagamento pendente;

- pagamento confirmado;

- autorização excepcional;

- separação;

- entrega;

- conclusão;

- inventário;

- divergência;

- alterações de acesso;

- segurança.

A notificação não deverá alterar automaticamente o estado da operação.

------------------------------------------------------------------------

**54. DOCUMENTOS E COMPROVANTES**

O sistema deverá suportar documentos, imagens, anexos e evidências.

Exemplos:

- imagem de produto;

- comprovante de pagamento;

- documento de aquisição;

- autorização excepcional;

- evidência de separação;

- evidência de entrega;

- documento de inventário;

- documento de devolução;

- evidência de ajuste.

Documento não é a própria verdade operacional.

Um comprovante de pagamento, por exemplo, não significa automaticamente que o pagamento foi confirmado.

------------------------------------------------------------------------

**55. AUDITORIA**

A auditoria será transversal.

Deverão ser rastreáveis, entre outros:

- login;

- alteração de acesso;

- criação/inativação de usuários;

- alterações de perfil;

- alterações de escopo;

- pedidos;

- itens;

- aprovações;

- cancelamentos;

- pagamentos;

- confirmações;

- estornos;

- autorizações;

- estoque;

- ajustes;

- inventários;

- configurações;

- mudanças de governança;

- integrações;

- migrações.

------------------------------------------------------------------------

**56. REGISTRO MÍNIMO DE AUDITORIA**

Um evento crítico deverá preservar, quando aplicável:

- evento;

- data/hora;

- identidade;

- Tenant;

- entidade;

- ação;

- resultado;

- estado anterior;

- novo estado;

- justificativa;

- autorização;

- contexto especial;

- origem/correlação.

O histórico não deverá ser silenciosamente apagado.

------------------------------------------------------------------------

**57. HISTÓRICO ≠ AUDITORIA**

O histórico deverá responder:

**“O que aconteceu com esta entidade?”**

A auditoria deverá responder:

**“Quem fez, quando fez, em qual contexto, com qual autorização e qual foi o resultado?”**

Os dois mecanismos são complementares.

------------------------------------------------------------------------

**58. IDENTIFICADORES**

As entidades críticas deverão possuir identificadores estáveis.

Não deverão ser reutilizados após exclusão lógica/inativação.

Deverão existir referências próprias para entidades como:

- Tenant;

- Usuário;

- Associado;

- Produto;

- Pedido;

- Item;

- Pagamento;

- Obrigação;

- Autorização;

- Movimento de estoque;

- Venda;

- Receita;

- Custo;

- Inventário;

- Ajuste;

- Auditoria;

- Integração;

- Mudança;

- Congelamento.

O formato técnico dos identificadores ainda não foi definido.

------------------------------------------------------------------------

**59. INTEGRAÇÕES**

A plataforma deverá ser preparada para integração futura com:

- sistemas financeiros;

- sistemas administrativos;

- sistemas corporativos;

- meios de pagamento;

- outros sistemas externos.

Entretanto, nenhum sistema externo foi definido como integração obrigatória nesta fase.

Integração não poderá:

- ultrapassar autorização;

- quebrar isolamento;

- alterar silenciosamente fatos internos;

- ignorar auditoria;

- substituir uma regra interna sem contrato formal.

------------------------------------------------------------------------

**60. CONTRATOS DE INTEGRAÇÃO**

Quando uma integração for definida, deverá possuir contrato contendo, conforme aplicável:

- origem;

- destino;

- entidades;

- eventos;

- campos;

- identificadores;

- versão;

- autenticação;

- frequência;

- erros;

- retentativas;

- idempotência;

- reconciliação;

- auditoria;

- desativação.

A integração deverá possuir controle de versão.

------------------------------------------------------------------------

**61. IDEMPOTÊNCIA**

Operações críticas deverão possuir proteção contra duplicidade.

Isso deverá abranger, conforme aplicável:

- pagamentos;

- confirmações;

- movimentações de estoque;

- ajustes;

- vendas;

- estornos;

- autorizações;

- integrações;

- migração.

Uma repetição técnica não deverá criar duplicidade comercial, financeira ou patrimonial.

------------------------------------------------------------------------

**62. FALHAS E RETENTATIVAS**

Falha técnica não significa automaticamente cancelamento da operação.

Retentativa não deverá significar repetição cega.

Antes de repetir uma operação crítica, o sistema deverá considerar se ela:

- foi executada;

- foi parcialmente executada;

- teve resultado desconhecido;

- foi rejeitada;

- está pendente de reconciliação.

------------------------------------------------------------------------

**63. RECONCILIAÇÃO**

Reconciliação deverá ser processo próprio.

Não deverá existir correção silenciosa.

A reconciliação deverá ser utilizada quando houver, por exemplo:

- divergência de pagamento;

- divergência de estoque;

- divergência de integração;

- resultado técnico desconhecido;

- inconsistência entre sistemas.

------------------------------------------------------------------------

**64. BACKUP**

O sistema deverá possuir arquitetura que permita preservação de:

- dados;

- configurações;

- histórico;

- auditoria;

- documentos;

- identificadores;

- registros de integração.

Os parâmetros técnicos de backup ainda não foram definidos.

------------------------------------------------------------------------

**65. RECUPERAÇÃO**

Backup não é recuperação.

Uma recuperação deverá ser:

- controlada;

- validada;

- auditável;

- reconciliada;

- compatível com a versão;

- preservadora da rastreabilidade;

- respeitadora do isolamento de Tenant.

Recuperações não deverão simplesmente sobrescrever fatos atuais sem controle.

------------------------------------------------------------------------

**66. MIGRAÇÃO DAS PLANILHAS**

As planilhas existentes são consideradas **fonte AS-IS**.

Não constituem modelo futuro do sistema.

A migração deverá seguir conceitualmente:

**Fonte → Extração → Normalização → Validação → Mapeamento → Carga → Homologação → Carga definitiva**

------------------------------------------------------------------------

**67. PRINCÍPIOS DE MIGRAÇÃO**

O sistema não deverá:

- inventar dados ausentes;

- presumir pagamentos;

- presumir vendas;

- presumir receitas;

- presumir baixas;

- transformar automaticamente datas duvidosas em fatos;

- presumir responsável financeiro;

- criar relações não comprovadas.

------------------------------------------------------------------------

**68. QUALIDADE DOS DADOS HISTÓRICOS**

Dados poderão ser classificados, conceitualmente, como:

- válidos;

- normalizáveis;

- ambíguos;

- incompletos;

- inválidos;

- não migráveis.

Registros rejeitados não deverão simplesmente desaparecer.

Deverá existir rastreabilidade da migração.

------------------------------------------------------------------------

**69. DADOS HISTÓRICOS ESPECÍFICOS**

A migração deverá tratar com especial atenção:

- variações de nomes;

- “Senior” / “Sênior”;

- produtos duplicados;

- produtos inativos;

- datas inconsistentes;

- datas como 01/01/2000;

- custos diferentes do mesmo produto;

- saldos históricos;

- PENDENTE;

- solicitante;

- associado;

- ramo/seção.

------------------------------------------------------------------------

**70. CUSTO MÉDIO NA MIGRAÇÃO**

As planilhas poderão conter custos históricos individuais.

Esses custos deverão ser preservados.

A inicialização do Custo Médio no novo sistema deverá ser definida no processo de migração.

Não deverá ser criada uma média artificial sem critério formal.

------------------------------------------------------------------------

**71. SEGURANÇA**

A segurança deverá considerar:

- autenticação;

- autorização;

- escopo;

- isolamento de Tenant;

- proteção de dados;

- auditoria;

- operações críticas;

- credenciais;

- recuperação;

- integrações;

- documentos;

- exportações.

A autenticação não concede autorização.

**72. AUTORIZAÇÃO**

A autorização deverá considerar:

**Identidade + Tenant + Perfil + Permissão + Escopo + Estado + Condições da operação**

A permissão não deverá ser apenas uma regra de interface.

Deverá ser aplicada no processamento da operação.

------------------------------------------------------------------------

**73. ESCOPOS**

Foram definidos conceitualmente:

- E0 — próprio;

- E1 — associados vinculados;

- E2 — grupo/seção;

- E3 — Tenant;

- E4 — plataforma/global.

Os perfis definitivos e seus escopos permanecem pendentes.

------------------------------------------------------------------------

**74. SEPARAÇÃO DE FUNÇÕES**

Quando aplicável, o sistema deverá permitir separação entre:

- solicitação;

- análise;

- aprovação;

- pagamento;

- confirmação;

- autorização excepcional;

- separação;

- entrega;

- ajuste;

- administração.

Operações de maior risco poderão exigir dupla autorização.

------------------------------------------------------------------------

**75. ADMINISTRADOR DO TENANT**

O Administrador do Tenant deverá atuar dentro do respectivo Tenant.

Não poderá:

- acessar outros Tenants;

- alterar G0;

- comprometer a integridade da auditoria;

- modificar a identidade Root;

- ultrapassar a governança da plataforma.

A inclusão ou alteração de Administrador do Tenant deverá exigir dupla autorização.

------------------------------------------------------------------------

**76. CICLO DE VIDA DO USUÁRIO**

Estados conceituais:

- Pré-cadastro;

- Convite enviado;

- Convite pendente;

- Convite aceito;

- Aguardando ativação;

- Ativo;

- Suspenso;

- Inativo;

- Encerrado.

A suspensão/inativação não deverá apagar o histórico.

------------------------------------------------------------------------

**77. CONVITES**

Convites deverão ser tratados como objetos próprios.

Um convite não representa automaticamente:

- usuário ativo;

- acesso efetivo;

- permissão irrestrita;

- escopo;

- responsabilidade financeira.

Na ativação, as autorizações deverão ser novamente validadas.

**78. CREDENCIAIS**

Credenciais deverão ser tratadas separadamente de:

- identidade;

- autorização;

- escopo;

- responsabilidade.

Recuperação de acesso não poderá conceder privilégios adicionais.

O administrador poderá solicitar mecanismos de alteração de senha, sem visualizar a credencial do usuário.

------------------------------------------------------------------------

**79. EXPERIÊNCIA OPERACIONAL**

A interface deverá refletir as regras de negócio, e não substituí-las.

O usuário deverá conseguir compreender:

- onde está;

- qual operação está realizando;

- qual item está tratando;

- qual associado está envolvido;

- por que uma ação está disponível;

- por que uma ação está bloqueada;

- qual é a próxima etapa;

- qual pendência existe.

------------------------------------------------------------------------

**80. FLUXO PRINCIPAL DO USUÁRIO**

Fluxo conceitual:

**Acesso → Contexto → Associado → Catálogo → Produto → Pedido → Análise → Aprovação → Pagamento → Separação → Entrega → Conclusão**

Com possibilidade de desvios:

- aguardando reposição;

- cancelamento;

- pagamento parcial;

- autorização excepcional;

- devolução;

- estorno;

- ajuste;

- reconciliação.

------------------------------------------------------------------------

**81. REQUISITOS FUNCIONAIS DO SISTEMA**

**RF-001 — Gestão de Tenants**

O sistema deverá permitir gestão controlada dos Tenants.

**RF-002 — Licenciamento**

O sistema deverá permitir controle de licenças conforme política da plataforma.

**RF-003 — Usuários**

O sistema deverá permitir criação, convite, ativação, suspensão e inativação de usuários.

**RF-004 — Perfis e permissões**

O sistema deverá permitir aplicação de perfis e permissões conforme matriz autorizada.

**RF-005 — Associados**

O sistema deverá permitir cadastro e gestão de associados.

**RF-006 — Vínculos**

O sistema deverá permitir vincular usuários aos associados autorizados.

**RF-007 — Catálogo**

O sistema deverá permitir cadastro e consulta de produtos.

**RF-008 — Imagens**

O sistema deverá permitir associação de imagens aos produtos.

**RF-009 — Preços**

O sistema deverá permitir gestão controlada de preços e preservação histórica.

**RF-010 — Aquisições**

O sistema deverá permitir registro de aquisições e custos.

**RF-011 — Recebimento**

O sistema deverá permitir recebimento integral ou parcial.

**RF-012 — Estoque**

O sistema deverá controlar entradas, saídas, saldos e movimentos.

**RF-013 — Inventário**

O sistema deverá permitir inventários e reconciliação.

**RF-014 — Pedido**

O sistema deverá permitir criação de pedidos.

**RF-015 — Item do pedido**

O sistema deverá permitir tratamento independente de cada item.

**RF-016 — Pedido multiassociado**

O sistema deverá permitir itens relacionados a associados diferentes dentro do mesmo pedido.

**RF-017 — Aprovação parcial**

O sistema deverá permitir aprovação parcial por item.

**RF-018 — Reposição**

O sistema deverá permitir colocar item em aguardando reposição.

**RF-019 — Cancelamento de item**

O sistema deverá permitir cancelamento individual.

**RF-020 — Cancelamento do pedido**

O sistema deverá controlar cancelamento integral conforme regras formais.

**RF-021 — Pagamento**

O sistema deverá registrar pagamentos.

**RF-022 — Pagamento parcial**

O sistema deverá permitir pagamentos parciais.

**RF-023 — Comprovantes**

O sistema deverá permitir anexação de comprovantes.

**RF-024 — Confirmação de pagamento**

O sistema deverá separar pagamento informado de pagamento confirmado.

**RF-025 — Saldo**

O sistema deverá calcular e controlar saldo financeiro pendente.

**RF-026 — Autorização excepcional**

O sistema deverá permitir autorização controlada para pagamento posterior.

**RF-027 — Separação**

O sistema deverá controlar separação parcial ou integral.

**RF-028 — Entrega**

O sistema deverá controlar entrega parcial ou integral.

**RF-029 — Venda**

O sistema deverá registrar vendas efetivas.

**RF-030 — Receita**

O sistema deverá permitir tratamento de receita conforme regras econômicas definidas.

**RF-031 — Custo**

O sistema deverá utilizar Custo Médio conforme regra definida.

**RF-032 — Resultado**

O sistema deverá permitir apuração de resultado conforme regras econômicas.

**RF-033 — Devoluções**

O sistema deverá controlar devoluções.

**RF-034 — Estornos**

O sistema deverá controlar estornos.

**RF-035 — Ajustes**

O sistema deverá controlar ajustes auditáveis.

**RF-036 — Notificações**

O sistema deverá gerar notificações derivadas de eventos relevantes.

**RF-037 — Pesquisa**

O sistema deverá permitir pesquisa dentro do escopo autorizado.

**RF-038 — Filtros**

O sistema deverá permitir filtros sem ampliar autorização.

**RF-039 — Dashboards**

O sistema deverá apresentar indicadores e painéis conforme autorização.

**RF-040 — Relatórios**

O sistema deverá disponibilizar relatórios conforme autorização.

**RF-041 — Exportações**

O sistema deverá controlar exportações por autorização.

**RF-042 — Auditoria**

O sistema deverá registrar eventos críticos.

**RF-043 — Histórico**

O sistema deverá preservar histórico das operações.

**RF-044 — Documentos**

O sistema deverá controlar documentos e anexos.

**RF-045 — Integrações**

O sistema deverá possuir arquitetura preparada para integrações futuras.

**RF-046 — Idempotência**

Operações críticas deverão possuir proteção contra duplicidade.

**RF-047 — Reconciliação**

O sistema deverá permitir tratamento formal de inconsistências.

**RF-048 — Migração**

O sistema deverá suportar processo controlado de migração dos dados históricos.

------------------------------------------------------------------------

**82. REQUISITOS NÃO FUNCIONAIS**

**RNF-001 — Multi-tenancy**

O sistema deverá manter isolamento entre Tenants.

**RNF-002 — Segurança**

Operações deverão ser protegidas por autenticação e autorização adequadas.

**RNF-003 — Controle de escopo**

O acesso deverá ser limitado ao escopo autorizado.

**RNF-004 — Integridade histórica**

Fatos históricos não deverão ser silenciosamente sobrescritos.

**RNF-005 — Auditabilidade**

Operações críticas deverão ser rastreáveis.

**RNF-006 — Rastreabilidade**

Deverá ser possível relacionar operação, item, usuário, associado, pagamento, estoque e demais fatos relacionados.

**RNF-007 — Não regressão**

Alterações deverão ser avaliadas quanto ao risco de regressão.

**RNF-008 — Idempotência**

Operações críticas repetidas não deverão gerar duplicidade.

**RNF-009 — Consistência**

O sistema deverá preservar coerência entre os domínios.

**RNF-010 — Segregação**

Dados operacionais, financeiros, econômicos e de governança deverão respeitar seus respectivos níveis de acesso.

**RNF-011 — Histórico**

Mudanças relevantes deverão manter histórico.

**RNF-012 — Recuperabilidade**

Dados e configurações deverão possuir estratégia controlada de recuperação.

**RNF-013 — Integrabilidade**

A arquitetura deverá permitir integração futura sem quebra dos domínios internos.

**RNF-014 — Versionamento**

Mudanças relevantes deverão possuir controle de versão.

**RNF-015 — Compatibilidade**

Integrações deverão utilizar contratos versionados.

**RNF-016 — Confiabilidade**

Falhas técnicas não deverão criar fatos incorretos silenciosamente.

**RNF-017 — Reprocessamento**

Processamentos sujeitos a falha deverão permitir reprocessamento controlado.

**RNF-018 — Reconciliação**

Resultados inconsistentes deverão poder ser reconciliados.

**RNF-019 — Segurança de exportação**

Exportações deverão respeitar autorização.

**RNF-020 — Segurança de pesquisa**

Consultas não poderão contornar o controle de acesso.

**RNF-021 — Governança**

Alterações estruturais deverão seguir processo formal.

**RNF-022 — Proteção G0**

Elementos G0 não poderão ser alterados pelo desenvolvimento normal.

**RNF-023 — Separação de ambientes**

Deverá existir separação conceitual entre desenvolvimento, homologação e produção.

**RNF-024 — Homologação**

Mudanças relevantes deverão ser homologadas conforme risco e impacto.

**RNF-025 — Testes de regressão**

Testes de regressão deverão ser proporcionais ao risco e impacto da alteração.

------------------------------------------------------------------------

**83. REQUISITOS DE GOVERNANÇA DO DESENVOLVIMENTO**

O desenvolvimento deverá obedecer aos seguintes princípios:

**83.1 Lovable é executor**

Lovable não possui autoridade para:

- alterar regras de negócio;

- redefinir arquitetura;

- decidir o que é G0;

- modificar permissões por conta própria;

- criar novos fluxos estruturais;

- eliminar histórico;

- alterar contratos.

**83.2 Mudanças deverão seguir:**

**Necessidade → Solicitação de Mudança → Classificação de risco → Análise de impacto → Autorização → Implementação controlada → Testes → Homologação quando aplicável → Nova versão → Revalidação/Congelemento**

------------------------------------------------------------------------

**84. CLASSIFICAÇÃO DE RISCO**

As mudanças deverão ser classificadas conceitualmente em:

- baixo risco;

- médio risco;

- alto risco;

- crítico.

Quanto maior o risco, maior deverá ser o nível de controle, testes, homologação e autorização.

------------------------------------------------------------------------

**85. UAT**

A homologação UAT deverá ser definida de acordo com:

- risco;

- impacto;

- criticidade;

- domínio afetado;

- possibilidade de regressão.

Não é obrigatório que toda alteração passe pelo mesmo nível de UAT.

Quando houver dúvida sobre a necessidade de UAT, a decisão deverá ser **confirmada antes de prosseguir**.

------------------------------------------------------------------------

**86. REQUISITOS DE TESTE**

Os testes deverão contemplar, conforme o módulo:

- caminho normal;

- caminho parcial;

- exceções;

- cancelamentos;

- falhas;

- permissões;

- escopos;

- multi-tenancy;

- auditoria;

- idempotência;

- reconciliação;

- regressão.

Deverão existir testes específicos para:

- pedido multiassociado;

- aprovação parcial;

- cancelamento parcial;

- reposição;

- pagamento parcial;

- autorização para pagamento posterior;

- entrega com saldo pendente;

- custo médio;

- devolução;

- estorno;

- inventário;

- acesso financeiro;

- exportação;

- Root em contexto de Tenant;

- isolamento entre Tenants.

------------------------------------------------------------------------

**87. REQUISITOS DE MIGRAÇÃO**

Antes da carga definitiva deverão ser realizados:

1.  preservação das fontes;

2.  extração;

3.  normalização;

4.  validação;

5.  mapeamento;

6.  carga de homologação;

7.  reconciliação;

8.  correção dos problemas identificados;

9.  validação;

10. carga definitiva.

------------------------------------------------------------------------

**88. CRITÉRIOS DE ACEITAÇÃO DO DESENVOLVIMENTO**

Uma funcionalidade não deverá ser considerada concluída apenas porque a interface funciona.

Deverá ser verificado:

- regra de negócio;

- autorização;

- escopo;

- dados;

- estados;

- histórico;

- auditoria;

- exceções;

- segurança;

- integração com os demais domínios;

- não regressão.

------------------------------------------------------------------------

**89. O QUE O DESENVOLVIMENTO NÃO DEVE INVENTAR**

Até que sejam formalmente definidos, o desenvolvimento não deverá inventar:

- banco de dados específico;

- framework;

- API;

- provedor de infraestrutura;

- mecanismo técnico de autenticação;

- mecanismo técnico de idempotência;

- formato de identificadores;

- RPO;

- RTO;

- política definitiva de backup;

- política definitiva de retenção;

- perfis definitivos;

- matriz definitiva de permissões;

- regra definitiva de reserva de estoque;

- momento definitivo da baixa;

- regras definitivas de receita;

- natureza jurídica da autorização de pagamento posterior;

- política definitiva de descontos;

- política definitiva de devoluções;

- regra definitiva de juros;

- regra definitiva de crédito;

- regra definitiva de perdas;

- regra definitiva de doações;

- sistemas externos específicos;

- contratos de integração ainda não aprovados.

------------------------------------------------------------------------

**90. PENDÊNCIAS QUE BLOQUEIAM A DEFINIÇÃO COMPLETA DE DETERMINADOS MÓDULOS**

**90.1 Governança**

Pendente:

- mecanismo de dupla autorização;

- procedimento Break-Glass;

- retenção de auditoria;

- critérios definitivos de congelamento.

**90.2 Usuários**

Pendente:

- catálogo definitivo de perfis;

- permissões;

- escopos;

- múltiplos Tenants por usuário;

- delegação;

- substituição temporária;

- regras definitivas de ativação/suspensão.

**90.3 Financeiro**

Pendente:

- unidade definitiva da obrigação;

- reconhecimento da receita;

- vencimentos;

- juros;

- créditos;

- estornos;

- devoluções financeiras;

- regras de pagamento parcial;

- comprovantes;

- conciliação.

**90.4 Comercial**

Pendente:

- fonte do preço;

- tabelas de preço;

- promoções;

- descontos;

- preço excepcional;

- momento de fixação do preço.

**90.5 Estoque**

Pendente:

- reserva;

- comprometimento;

- momento da baixa;

- estoque negativo;

- localização;

- lotes;

- variações;

- devoluções;

- perdas;

- danos.

**90.6 Custos**

Pendente:

- gatilhos exatos de atualização do Custo Médio;

- precisão;

- arredondamento;

- tratamento de perdas;

- tratamento de doações;

- devoluções;

- ajustes.

**90.7 Integrações**

Pendente:

- sistemas externos;

- contratos;

- autenticação;

- eventos;

- frequência;

- reconciliação;

- contingência;

- monitoramento.

**90.8 Recuperação**

Pendente:

- RPO;

- RTO;

- frequência;

- retenção;

- estratégia;

- granularidade;

- ambiente de recuperação;

- testes de recuperação.

------------------------------------------------------------------------

**91. MATRIZ DE DEPENDÊNCIA PARA DESENVOLVIMENTO**

| **Área** | **Situação** | **Desenvolvimento** |
|----|----|----|
| Multi-tenancy | Confirmado | Pode iniciar |
| Root | Confirmado | Pode iniciar |
| G0 | Confirmado | Pode iniciar com proteção |
| Tenant | Consolidado | Pode iniciar |
| Produto | Consolidado | Pode iniciar |
| Catálogo | Consolidado | Pode iniciar |
| Usuário | Parcialmente definido | Depende da matriz de perfis |
| Associado | Consolidado | Pode iniciar conceitualmente |
| Pedido | Confirmado | Pode iniciar |
| Item | Confirmado | Pode iniciar |
| Aprovação parcial | Confirmado | Pode iniciar |
| Reposição | Confirmado | Pode iniciar |
| Cancelamento de item | Confirmado | Pode iniciar |
| Pagamento | Parcial | Requer detalhamento |
| Pagamento parcial | Confirmado conceitualmente | Requer detalhamento operacional |
| Autorização posterior | Confirmado conceitualmente | Requer regras de alçada |
| Estoque | Consolidado | Pode iniciar conceitualmente |
| Reserva | Pendente | Não inventar |
| Custo Médio | Confirmado | Pode iniciar conceitualmente |
| Venda | Consolidado | Requer regras finais |
| Receita | Pendente | Não inventar reconhecimento |
| Resultado | Parcial | Depende das regras econômicas |
| Inventário | Consolidado | Pode iniciar conceitualmente |
| Relatórios | Consolidado | Requer matriz de acesso |
| Dashboards | Consolidado | Requer indicadores definitivos |
| Notificações | Consolidado | Requer catálogo final |
| Integrações | Preparado | Não implementar integração específica sem definição |
| Migração | Consolidado conceitualmente | Requer plano detalhado |
| Backup | Conceitual | Requer definição técnica |
| Recuperação | Conceitual | Requer RPO/RTO e estratégia |

------------------------------------------------------------------------

**92. MODELO DE DADOS MÍNIMO CONSOLIDADO**

O sistema deverá contemplar conceitualmente as seguintes entidades:

**Governança**

- Tenant;

- License;

- Global Configuration;

- Change Request;

- Freeze;

- Audit Event.

**Identidade**

- User;

- Role;

- Permission;

- User-Tenant Relationship;

- Invitation;

- Credential/Access Context.

**Pessoas**

- Associated;

- Branch/Section;

- Financial Responsibility/Vínculo.

**Catálogo**

- Product;

- Category;

- Image;

- Price;

- Price History.

**Aquisição**

- Acquisition;

- Acquisition Item;

- Supplier, quando definido;

- Receipt.

**Estoque**

- Stock;

- Stock Movement;

- Inventory;

- Inventory Count;

- Adjustment;

- Loss/Damage;

- Reservation/Commitment, quando definido.

**Comercial**

- Order;

- Order Item;

- Sale;

- Sale Item.

**Financeiro**

- Financial Obligation;

- Payment;

- Payment Proof;

- Financial Balance;

- Credit, quando definido;

- Reversal/Refund, quando definido.

**Autorizações**

- Later Payment Authorization;

- Authorization History.

**Operação**

- Separation;

- Delivery;

- Return;

- Cancellation;

- Reversal.

**Econômico**

- Revenue;

- Cost;

- Result.

**Comunicação**

- Event;

- Notification;

- Message.

**Evidências**

- Document;

- File;

- Attachment;

- Evidence.

**Integração**

- Integration Event;

- External Reference;

- Correlation.

------------------------------------------------------------------------

**93. REGRAS ESTRUTURAIS QUE NÃO PODEM SER VIOLADAS**

O sistema não deverá permitir que:

1.  um Tenant acesse dados de outro sem autorização de governança;

2.  um usuário acesse associado fora de seu escopo;

3.  uma pesquisa amplie autorização;

4.  uma exportação contorne autorização;

5.  um pedido seja considerado uniformemente processado quando seus itens possuírem situações diferentes;

6.  um item cancelado seja entregue;

7.  um item aguardando reposição seja entregue sem mudança formal de situação;

8.  um item seja entregue com pagamento pendente sem autorização válida;

9.  autorização excepcional seja tratada como pagamento;

10. pagamento seja tratado automaticamente como receita;

11. produto seja confundido com estoque;

12. custo seja confundido com preço;

13. preço atual altere venda histórica;

14. custo atual altere historicamente uma operação já registrada;

15. um ajuste apague o movimento anterior;

16. uma devolução apague a venda original;

17. um estorno apague o fato original;

18. uma notificação altere sozinha uma operação;

19. uma integração ignore autorização;

20. uma falha técnica gere silenciosamente duplicidade;

21. o Root perca sua identidade ao assumir contexto de Tenant;

22. G0 seja alterado pelo desenvolvimento normal;

23. dados históricos sejam inventados durante migração.

------------------------------------------------------------------------

**94. PRINCÍPIO DE FONTE ÚNICA DA VERDADE**

Cada domínio deverá possuir sua fonte oficial.

Relatórios, dashboards, notificações, pesquisas e integrações deverão consumir informações dos domínios oficiais.

Não deverá haver criação de “verdades paralelas”.

Especialmente:

- estoque deve vir dos movimentos oficiais;

- custo deve utilizar Custo Médio oficial;

- preço praticado deve vir do registro da operação;

- pagamento deve vir do domínio financeiro;

- venda deve vir do domínio comercial;

- auditoria deve vir do registro de auditoria;

- estado deve vir da máquina de estados oficial.

------------------------------------------------------------------------

**95. PRINCÍPIO DE HISTÓRICO**

O sistema deverá privilegiar:

**inativação, cancelamento, reversão, estorno ou ajuste**

em vez de:

**apagamento silencioso.**

Fatos históricos relevantes deverão permanecer rastreáveis.

**96. PRINCÍPIO DE NÃO REGRESSÃO**

Nenhuma alteração deverá ser considerada isoladamente.

Antes de modificar uma funcionalidade, deverá ser analisado o impacto sobre:

- dados;

- regras;

- estados;

- permissões;

- estoque;

- financeiro;

- relatórios;

- auditoria;

- integrações;

- migração;

- segurança.

------------------------------------------------------------------------

**97. BASE PARA O DESENVOLVIMENTO**

O desenvolvimento poderá iniciar sobre os requisitos consolidados, mas deverá respeitar o seguinte princípio:

**Desenvolver o que está definido; especificar o que está incompleto; não inventar o que está pendente.**

Quando uma pendência bloquear uma funcionalidade, ela deverá ser formalmente identificada e tratada antes da implementação definitiva daquela parte.

Não deverá ser criada uma solução provisória silenciosa que posteriormente se transforme em regra estrutural.

------------------------------------------------------------------------

**98. PRIMEIRO CICLO DE DESENVOLVIMENTO**

A sequência recomendada para iniciar a implementação é:

**Fase 1 — Fundação**

- Tenant;

- Root;

- governança;

- G0;

- usuários;

- autenticação;

- autorização;

- auditoria;

- contexto de Tenant.

**Fase 2 — Cadastros estruturais**

- associados;

- vínculos;

- produtos;

- categorias;

- imagens;

- configurações.

**Fase 3 — Catálogo e estoque**

- preços;

- aquisições;

- recebimentos;

- estoque;

- movimentos;

- Custo Médio.

**Fase 4 — Loja e pedidos**

- catálogo;

- carrinho/pedido;

- associados;

- itens;

- aprovação parcial;

- reposição;

- cancelamento.

**Fase 5 — Financeiro operacional**

- obrigação;

- pagamentos;

- pagamentos parciais;

- saldo;

- comprovantes;

- confirmação.

**Fase 6 — Operação**

- autorização para pagamento posterior;

- separação;

- entrega;

- baixa;

- venda.

**Fase 7 — Econômico**

- receita;

- custos;

- resultado;

- relatórios econômicos.

**Fase 8 — Controle**

- devoluções;

- estornos;

- ajustes;

- inventário;

- reconciliação.

**Fase 9 — Informação**

- pesquisa;

- relatórios;

- dashboards;

- indicadores;

- notificações;

- documentos.

**Fase 10 — Migração e integração**

- migração histórica;

- homologação;

- reconciliação;

- integrações futuras.

------------------------------------------------------------------------

**99. CRITÉRIO PARA CONSIDERAR O REQUISITO “PRONTO”**

Um requisito somente será considerado concluído quando:

1.  estiver implementado;

2.  respeitar a regra de negócio;

3.  respeitar autorização;

4.  respeitar escopo;

5.  respeitar Tenant;

6.  preservar histórico;

7.  possuir auditoria quando aplicável;

8.  possuir tratamento de exceções;

9.  não criar regressão conhecida;

10. possuir teste correspondente;

11. estiver homologado quando exigido pelo risco;

12. estiver documentado.

------------------------------------------------------------------------

**100. BASELINE DE DECISÕES CONFIRMADAS**

As seguintes decisões estão consolidadas e não deverão ser reabertas durante o desenvolvimento normal:

- sistema multi-tenant;

- um único Root;

- Break-Glass separado;

- Root mantém identidade ao acessar Tenant;

- G0 protegido;

- Lovable como executor;

- User ≠ Associated;

- Requestor ≠ Associated;

- Financial Responsible distinto;

- Order como agregador;

- Item com ciclo próprio;

- aprovação parcial;

- cancelamento por item;

- item aguardando reposição;

- pagamento parcial;

- autorização para pagamento posterior;

- autorização ≠ pagamento;

- entrega ≠ conclusão financeira;

- Product ≠ Stock;

- Cost ≠ Sale Price;

- preservação do preço efetivamente praticado;

- Custo Médio;

- Sale ≠ Order;

- Payment ≠ Revenue;

- histórico preservado;

- auditoria transversal;

- pesquisa não concede acesso;

- exportação exige autorização;

- integração não pode ignorar governança;

- idempotência;

- reconciliação;

- backup ≠ recovery;

- recuperação controlada;

- planilhas como AS-IS;

- não invenção de dados históricos.

------------------------------------------------------------------------

**101. GATE DE DESENVOLVIMENTO**

Este documento estabelece:

**STATUS**

**APROVADO PARA INÍCIO DO DESENVOLVIMENTO CONTROLADO**

Não significa:

**“todos os detalhes estão definitivamente especificados”.**

Significa que existe uma base suficiente para iniciar as fundações e os módulos cujos requisitos já estão consolidados.

Os módulos dependentes de decisões pendentes deverão permanecer controlados até que suas regras sejam formalizadas.

------------------------------------------------------------------------

**102. REGRA FINAL DE GOVERNANÇA**

Nenhuma lacuna deste documento deverá ser preenchida por inferência silenciosa do desenvolvimento.

Quando surgir uma questão não definida:

**Identificar → Registrar → Avaliar impacto → Propor solução → Autorizar → Documentar → Implementar → Testar → Homologar quando aplicável.**

O desenvolvimento não deverá transformar uma hipótese em regra definitiva sem decisão formal.

------------------------------------------------------------------------

**103. CONCLUSÃO**

Os DOC-001 a DOC-042 estabelecem uma arquitetura conceitual suficientemente estruturada para iniciar a transformação do produto em sistema.

O presente documento consolida essa base em requisitos de negócio e sistema.

A plataforma deverá preservar como fundamentos:

**Governança → Identidade → Tenant → Associado → Produto → Estoque → Pedido → Item → Obrigação → Pagamento → Autorização → Separação → Entrega → Venda → Receita → Custo → Resultado → Relatórios → Auditoria → Integrações**

sem perder a rastreabilidade entre esses domínios.

A implementação deverá ser incremental, controlada e orientada por requisitos.

O desenvolvimento não deverá utilizar a ausência de uma definição específica como autorização para criar uma regra estrutural.

**Estado documental:**

**BASELINE DE REQUISITOS V1.0**  
**APROVADO PARA DESENVOLVIMENTO CONTROLADO**  
**PENDÊNCIAS DEVEM SER TRATADAS POR ESPECIFICAÇÃO E CONTROLE DE MUDANÇAS**
