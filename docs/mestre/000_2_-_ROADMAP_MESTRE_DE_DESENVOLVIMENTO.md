**ROADMAP MESTRE DE DESENVOLVIMENTO**

**Plataforma Comercial Multi-Tenant para Grupos Escoteiros**

**Produto:** Plataforma Comercial Multi-Tenant  
**Ambiente de desenvolvimento:** Lovable  
**Versão:** 1.0  
**Base:** Documento Mestre de Requisitos V1.0 + DOC-001 a DOC-042  
**Status:** ROADMAP BASELINE PARA DESENVOLVIMENTO CONTROLADO

------------------------------------------------------------------------

**1. OBJETIVO DO ROADMAP**

Este Roadmap estabelece a sequência controlada para transformar a arquitetura e os requisitos consolidados em um produto funcional.

O roadmap não representa simplesmente uma lista de telas ou funcionalidades.

Ele estabelece uma sequência de construção considerando:

- dependências entre domínios;

- governança;

- segurança;

- multi-tenancy;

- dados;

- estados;

- permissões;

- estoque;

- financeiro;

- comercial;

- auditoria;

- relatórios;

- migração;

- integrações;

- testes;

- homologação;

- não regressão.

A regra fundamental é:

**Não implementar um domínio antes de existir a fundação necessária para garantir sua integridade.**

**2. PRINCÍPIO DE EXECUÇÃO**

O desenvolvimento deverá seguir:

**Fundação → Estrutura → Operação → Financeiro → Comercial → Econômico → Controle → Informação → Migração → Integrações → Produção**

Cada etapa deverá produzir uma versão funcional e verificável.

Não se recomenda construir todo o sistema e somente depois realizar os testes.

------------------------------------------------------------------------

**3. ESTRUTURA DO ROADMAP**

O roadmap está dividido em 10 grandes fases:

| **Fase** | **Nome** | **Objetivo** |
|----|----|----|
| F0 | Governança e Preparação | Preparar ambiente e controles |
| F1 | Fundação da Plataforma | Tenant, Root, usuários, segurança |
| F2 | Cadastros Estruturais | Associados, vínculos e configurações |
| F3 | Catálogo, Preços e Estoque | Produtos, aquisições e estoque |
| F4 | Loja e Pedidos | Pedido e ciclo operacional |
| F5 | Financeiro Operacional | Obrigações e pagamentos |
| F6 | Operação Comercial | Autorização, separação, entrega e venda |
| F7 | Econômico e Controle | Receita, custos, resultado, inventário |
| F8 | Informação e Experiência | Relatórios, dashboards, busca e notificações |
| F9 | Migração e Integrações | Dados históricos e integrações |
| F10 | Homologação e Produção | Validação final e entrada controlada |

------------------------------------------------------------------------

**4. F0 — GOVERNANÇA E PREPARAÇÃO**

**Objetivo**

Criar as condições para que o desenvolvimento possa começar sem comprometer as decisões arquiteturais já consolidadas.

**Entregáveis**

**F0.1 — Baseline documental**

Estabelecer como referências:

- DOC-001 a DOC-042;

- Documento Mestre de Requisitos V1.0;

- Roadmap V1.0.

**F0.2 — Registro das decisões confirmadas**

Registrar como protegidas as decisões já consolidadas.

**F0.3 — Registro das pendências**

Separar:

- confirmado;

- consolidado;

- pendente;

- validação.

**F0.4 — Zonas de governança**

Estabelecer G0, G1, G2, G3 e G4 conforme arquitetura.

**F0.5 — Ambientes**

Estabelecer conceitualmente:

- desenvolvimento;

- homologação;

- produção.

**F0.6 — Controle de mudanças**

Toda alteração estrutural deverá possuir registro.

------------------------------------------------------------------------

**Gate F0**

Não iniciar F1 enquanto não estiverem disponíveis:

- baseline documental;

- regras G0;

- processo de mudança;

- ambiente de homologação;

- mecanismo de acompanhamento de versão.

------------------------------------------------------------------------

**5. F1 — FUNDAÇÃO DA PLATAFORMA**

**Objetivo**

Construir a fundação sobre a qual todos os demais módulos dependerão.

Esta é uma das fases mais críticas do projeto.

------------------------------------------------------------------------

**F1.1 — Multi-tenancy**

Implementar:

- Tenant;

- identificação do Tenant;

- isolamento;

- contexto de Tenant;

- controle estrutural.

**Critério**

Nenhum dado operacional poderá existir sem contexto adequado de Tenant quando aplicável.

------------------------------------------------------------------------

**F1.2 — Root**

Implementar:

- identidade Root;

- administração global;

- acesso aos Tenants;

- contexto de Tenant;

- preservação da identidade real;

- auditoria do contexto assumido.

------------------------------------------------------------------------

**F1.3 — Break-Glass**

Implementar a estrutura conforme regra que vier a ser formalizada.

**Não inventar mecanismo técnico antes da definição.**

------------------------------------------------------------------------

**F1.4 — Usuários**

Implementar:

- identidade;

- convite;

- ativação;

- suspensão;

- inativação;

- recuperação;

- ciclo de vida.

------------------------------------------------------------------------

**F1.5 — Perfis e permissões**

Implementar a estrutura necessária para:

- perfil;

- permissão;

- escopo.

A matriz definitiva deverá ser validada antes da liberação ampla.

------------------------------------------------------------------------

**F1.6 — Auditoria**

Implementar o núcleo de:

- eventos;

- identidade;

- Tenant;

- entidade;

- ação;

- resultado;

- histórico.

------------------------------------------------------------------------

**F1.7 — Segurança de acesso**

Validar:

- autenticação;

- autorização;

- escopo;

- acesso direto;

- URL;

- consultas;

- exportações.

------------------------------------------------------------------------

**Gate F1**

**Testes obrigatórios**

- isolamento entre Tenants;

- Root;

- contexto Root → Tenant;

- auditoria;

- usuários;

- permissões;

- escopos;

- tentativa de acesso indevido;

- tentativa de acesso cruzado entre Tenants.

**Resultado esperado**

**FUNDAÇÃO HOMOLOGADA**

Somente então avançar para F2.

------------------------------------------------------------------------

**6. F2 — CADASTROS ESTRUTURAIS**

**Objetivo**

Construir as entidades que alimentarão os processos comerciais.

------------------------------------------------------------------------

**F2.1 — Associados**

Implementar:

- cadastro;

- identificação;

- situação;

- histórico.

------------------------------------------------------------------------

**F2.2 — Vínculos**

Implementar relacionamento entre:

- usuário;

- associado;

- seção/ramo;

- escopo.

Deverá permitir o conceito de:

**um usuário → vários associados**, quando autorizado.

------------------------------------------------------------------------

**F2.3 — Responsabilidade financeira**

Preparar estrutura para identificar o responsável financeiro.

Não presumir que:

- solicitante;

- associado;

- responsável financeiro

sejam a mesma pessoa.

------------------------------------------------------------------------

**F2.4 — Seções/Ramos**

Preparar parametrização por Tenant.

Não hardcodar os valores observados nas planilhas.

------------------------------------------------------------------------

**F2.5 — Configurações do Tenant**

Implementar apenas parâmetros já autorizados.

------------------------------------------------------------------------

**Gate F2**

Validar:

- usuário com um associado;

- usuário com múltiplos associados;

- isolamento entre associados;

- escopo;

- histórico;

- responsabilidade financeira.

------------------------------------------------------------------------

**7. F3 — CATÁLOGO, PREÇOS E ESTOQUE**

**Objetivo**

Construir o núcleo físico/comercial do produto.

------------------------------------------------------------------------

**7.1 — Catálogo**

Implementar:

- produtos;

- categorias;

- grupos;

- imagens;

- ativo/inativo.

------------------------------------------------------------------------

**7.2 — Preços**

Implementar:

- preço vigente;

- histórico;

- preço aplicado ao pedido;

- preservação histórica.

A arquitetura deverá impedir que alteração do preço atual modifique pedidos antigos.

------------------------------------------------------------------------

**7.3 — Aquisições**

Implementar:

- aquisição;

- custo;

- recebimento;

- recebimento parcial;

- divergências.

------------------------------------------------------------------------

**7.4 — Estoque**

Implementar:

- estoque;

- entradas;

- saídas;

- movimentos;

- saldo;

- disponibilidade.

------------------------------------------------------------------------

**7.5 — Custo Médio**

Implementar a metodologia definida:

**Custo Médio**

Deverão ser preservados os custos históricos de aquisição.

------------------------------------------------------------------------

**7.6 — Inventário inicial**

Preparar estrutura para:

- contagem;

- divergência;

- ajuste;

- reconciliação.

------------------------------------------------------------------------

**Gate F3**

Testar:

1.  cadastro de produto;

2.  aquisição;

3.  recebimento;

4.  entrada;

5.  cálculo do Custo Médio;

6.  saída;

7.  saldo;

8.  histórico;

9.  ajuste;

10. isolamento por Tenant.

**Resultado**

**CATÁLOGO E ESTOQUE HOMOLOGADOS**

**8. F4 — LOJA E PEDIDOS**

**Objetivo**

Construir a operação principal de compra.

------------------------------------------------------------------------

**F4.1 — Catálogo para usuário**

Permitir:

- visualizar produtos;

- imagens;

- informações comerciais;

- disponibilidade conforme autorização.

------------------------------------------------------------------------

**F4.2 — Criação do pedido**

Permitir:

- seleção de produtos;

- quantidade;

- associado;

- envio.

------------------------------------------------------------------------

**F4.3 — Pedido multiassociado**

Permitir:

**Pedido → Item A → Associado A**

**Pedido → Item B → Associado B**

------------------------------------------------------------------------

**F4.4 — Análise**

Implementar:

**Solicitado → Em análise**

------------------------------------------------------------------------

**F4.5 — Aprovação parcial**

Implementar:

- aprovação de item;

- manutenção de item aguardando reposição;

- cancelamento de item;

- continuidade dos demais.

------------------------------------------------------------------------

**F4.6 — Máquina de estados**

Implementar os estados aprovados para o ciclo do item.

------------------------------------------------------------------------

**F4.7 — Reposição**

Permitir:

**Aguardando reposição → Reanálise**

------------------------------------------------------------------------

**F4.8 — Cancelamento**

Permitir:

- cancelamento de item;

- cancelamento do pedido somente conforme regras.

------------------------------------------------------------------------

**Gate F4**

**Cenário obrigatório**

Pedido:

| **Item** | **Associado** | **Resultado**        |
|----------|---------------|----------------------|
| A        | A             | Aprovado             |
| B        | A             | Aguardando reposição |
| C        | B             | Cancelado            |
| D        | C             | Aguardando pagamento |

O sistema deverá manter o pedido operacionalmente coerente.

------------------------------------------------------------------------

**9. F5 — FINANCEIRO OPERACIONAL**

**Objetivo**

Implementar a obrigação financeira e o pagamento sem misturar conceitos comerciais.

------------------------------------------------------------------------

**F5.1 — Obrigação**

Implementar estrutura para:

- valor devido;

- associado;

- responsável financeiro;

- origem;

- histórico.

------------------------------------------------------------------------

**F5.2 — Pagamento**

Implementar:

- pagamento informado;

- meio;

- valor;

- data;

- comprovante;

- análise;

- confirmação.

------------------------------------------------------------------------

**F5.3 — Pagamento parcial**

Implementar:

**Valor devido**

menos

**Pagamentos válidos**

igual a

**Saldo**

------------------------------------------------------------------------

**F5.4 — Pagamento por associado**

O pagamento deverá respeitar o associado correspondente.

Não poderá liquidar automaticamente obrigação de outro associado.

------------------------------------------------------------------------

**F5.5 — Estados financeiros**

Implementar os estados financeiros definidos conceitualmente.

------------------------------------------------------------------------

**F5.6 — Segurança financeira**

Validar acesso por:

- usuário;

- Tenant;

- perfil;

- associado;

- responsabilidade financeira.

------------------------------------------------------------------------

**Gate F5**

Testar:

- pagamento integral;

- pagamento parcial;

- pagamento recusado;

- pagamento em análise;

- saldo;

- quitação;

- acesso indevido;

- múltiplos associados.

------------------------------------------------------------------------

**10. F6 — OPERAÇÃO COMERCIAL**

**Objetivo**

Conectar aprovação, pagamento, autorização excepcional, separação, entrega e venda.

------------------------------------------------------------------------

**F6.1 — Autorização para pagamento posterior**

Implementar somente após definição das regras de:

- alçada;

- responsável;

- validade;

- limite;

- revogação;

- uso.

A autorização deverá permanecer distinta do pagamento.

------------------------------------------------------------------------

**F6.2 — Liberação excepcional**

Permitir que item autorizado avance operacionalmente.

------------------------------------------------------------------------

**F6.3 — Separação**

Implementar:

- separação;

- separação parcial;

- controle por item.

------------------------------------------------------------------------

**F6.4 — Entrega**

Implementar:

- entrega;

- entrega parcial;

- responsável;

- histórico.

------------------------------------------------------------------------

**F6.5 — Baixa de estoque**

Implementar somente após definição formal do momento de baixa.

------------------------------------------------------------------------

**F6.6 — Venda**

Registrar:

- item vendido;

- quantidade;

- preço praticado;

- custo aplicável;

- vínculo com origem.

------------------------------------------------------------------------

**F6.7 — Conclusão**

Permitir conclusão somente quando as condições operacionais e financeiras forem atendidas.

------------------------------------------------------------------------

**Gate F6**

**Cenário normal**

**Aprovado → Pago → Separado → Entregue → Concluído**

**Cenário excepcional**

**Aprovado → Pagamento parcial → Autorização → Separação → Entrega → Pendente financeiro → Pagamento final → Concluído**

Esse cenário será um dos principais testes do sistema.

------------------------------------------------------------------------

**11. F7 — ECONÔMICO E CONTROLE**

**Objetivo**

Construir o núcleo de controle patrimonial e econômico.

------------------------------------------------------------------------

**F7.1 — Receita**

Implementar conforme regra de reconhecimento definida.

**Não implementar regra contábil/econômica não aprovada.**

------------------------------------------------------------------------

**F7.2 — Custos**

Utilizar exclusivamente a metodologia oficial de Custo Médio.

------------------------------------------------------------------------

**F7.3 — Resultado**

Conceitualmente:

**Resultado = Receita − Custos**

A fórmula operacional definitiva dependerá das regras econômicas.

------------------------------------------------------------------------

**F7.4 — Inventário**

Implementar:

- abertura;

- contagem;

- comparação;

- divergência;

- classificação;

- ajuste;

- encerramento.

------------------------------------------------------------------------

**F7.5 — Perdas e danos**

Implementar tratamento específico após definição econômica.

------------------------------------------------------------------------

**F7.6 — Devoluções**

Implementar:

- devolução parcial;

- devolução total;

- inspeção;

- retorno ao estoque quando autorizado;

- bloqueio;

- descarte.

------------------------------------------------------------------------

**F7.7 — Estornos**

Implementar preservando o evento original.

------------------------------------------------------------------------

**Gate F7**

Validar:

- custo médio;

- venda;

- receita;

- resultado;

- devolução;

- estorno;

- inventário;

- ajustes;

- perdas.

------------------------------------------------------------------------

**12. F8 — INFORMAÇÃO E EXPERIÊNCIA**

**Objetivo**

Transformar os dados operacionais em experiência de uso, informação e gestão.

------------------------------------------------------------------------

**F8.1 — Pesquisa**

Implementar:

- busca;

- filtros;

- ordenação;

- navegação.

Sempre respeitando autorização.

------------------------------------------------------------------------

**F8.2 — Relatórios**

Implementar inicialmente:

**Operacionais**

- pedidos;

- itens;

- estoque;

- entregas.

**Gerenciais**

- volumes;

- situação;

- acompanhamento.

**Financeiros**

- obrigações;

- pagamentos;

- saldos.

**Econômicos**

- vendas;

- receitas;

- custos;

- resultado.

**Governança**

- usuários;

- acessos;

- auditoria.

------------------------------------------------------------------------

**F8.3 — Exportação**

Implementar exportação somente dentro do escopo autorizado.

------------------------------------------------------------------------

**F8.4 — Dashboards**

Construir após definição dos indicadores oficiais.

------------------------------------------------------------------------

**F8.5 — Notificações**

Implementar catálogo inicial:

- pedido;

- aprovação;

- cancelamento;

- reposição;

- pagamento;

- autorização;

- separação;

- entrega;

- conclusão.

------------------------------------------------------------------------

**F8.6 — Documentos**

Implementar:

- anexos;

- imagens;

- comprovantes;

- evidências.

------------------------------------------------------------------------

**Gate F8**

Validar:

- acesso por perfil;

- escopo;

- relatórios;

- exportação;

- dashboards;

- notificações;

- documentos.

------------------------------------------------------------------------

**13. F9 — MIGRAÇÃO E INTEGRAÇÕES**

**Objetivo**

Trazer o histórico real para a plataforma e preparar integração futura.

------------------------------------------------------------------------

**F9.1 — Preparação das planilhas**

Preservar arquivos originais.

------------------------------------------------------------------------

**F9.2 — Normalização**

Tratar:

- nomes;

- produtos;

- categorias;

- ramos;

- datas;

- custos;

- preços.

------------------------------------------------------------------------

**F9.3 — Classificação**

Separar:

- válido;

- normalizável;

- ambíguo;

- incompleto;

- inválido;

- não migrável.

------------------------------------------------------------------------

**F9.4 — Homologação da migração**

Realizar carga controlada.

Comparar:

- produtos;

- saldos;

- custos;

- histórico;

- pedidos;

- registros disponíveis.

------------------------------------------------------------------------

**F9.5 — Carga definitiva**

Somente após homologação.

------------------------------------------------------------------------

**F9.6 — Integrações**

Somente implementar integrações externas após:

- definição do sistema externo;

- contrato;

- autenticação;

- eventos;

- dados;

- responsabilidades;

- reconciliação.

------------------------------------------------------------------------

**14. F10 — HOMOLOGAÇÃO E PRODUÇÃO**

**Objetivo**

Validar o produto completo antes da operação oficial.

------------------------------------------------------------------------

**F10.1 — Teste integrado**

Testar a jornada completa:

**Usuário → Associado → Produto → Pedido → Aprovação → Pagamento → Separação → Entrega → Venda → Receita → Resultado**

------------------------------------------------------------------------

**F10.2 — Testes de exceção**

Testar:

- cancelamento;

- reposição;

- pagamento parcial;

- autorização excepcional;

- devolução;

- estorno;

- ajuste;

- divergência;

- falha;

- reconciliação.

------------------------------------------------------------------------

**F10.3 — Segurança**

Testar:

- Tenant;

- Root;

- permissões;

- escopos;

- exportações;

- acesso indireto;

- URLs;

- APIs/integradores, quando existentes.

**F10.4 — Regressão**

Executar regressão proporcional ao risco.

------------------------------------------------------------------------

**F10.5 — UAT**

Executar homologação funcional.

------------------------------------------------------------------------

**F10.6 — Go/No-Go**

Antes da produção, verificar:

- requisitos críticos;

- segurança;

- dados;

- auditoria;

- estoque;

- financeiro;

- operação;

- migração;

- backup;

- recuperação;

- pendências conhecidas.

------------------------------------------------------------------------

**15. MAPA DE DEPENDÊNCIAS**

A sequência estrutural principal é:

GOVERNANÇA

↓

MULTI-TENANT

↓

IDENTIDADE / ACESSO

↓

USUÁRIOS / ESCOPOS

↓

ASSOCIADOS

↓

PRODUTOS

↓

PREÇOS / CUSTOS

↓

ESTOQUE

↓

PEDIDOS

↓

ITENS / ESTADOS

↓

OBRIGAÇÕES

↓

PAGAMENTOS

↓

AUTORIZAÇÕES

↓

SEPARAÇÃO

↓

ENTREGA

↓

BAIXA

↓

VENDA

↓

RECEITA / CUSTOS

↓

RESULTADO

↓

RELATÓRIOS / DASHBOARDS

↓

MIGRAÇÃO / INTEGRAÇÕES

↓

PRODUÇÃO

------------------------------------------------------------------------

**16. CAMINHOS TRANSVERSAIS**

Existem componentes que não seguem uma sequência linear.

Eles acompanham praticamente todo o projeto:

┌── Segurança

│

├── Auditoria

│

├── Governança

│

DESENVOLVIMENTO ────┼── Testes

│

├── Histórico

│

├── Idempotência

│

├── Não regressão

│

└── Controle de mudanças

Esses elementos não devem ser deixados para o final.

------------------------------------------------------------------------

**17. ROADMAP MACRO**

| **Fase** | **Principal entrega** | **Dependência**     |
|----------|-----------------------|---------------------|
| F0       | Governança            | Nenhuma             |
| F1       | Fundação              | F0                  |
| F2       | Cadastros             | F1                  |
| F3       | Catálogo/Estoque      | F2                  |
| F4       | Pedidos               | F3                  |
| F5       | Financeiro            | F4                  |
| F6       | Operação Comercial    | F5                  |
| F7       | Econômico/Controle    | F6                  |
| F8       | Informação            | F4/F5/F6/F7         |
| F9       | Migração/Integração   | Sistema consolidado |
| F10      | Produção              | Todas               |

------------------------------------------------------------------------

**18. PRIORIDADE DE DESENVOLVIMENTO**

**P0 — FUNDAMENTAL**

Obrigatório antes da operação:

- Tenant;

- isolamento;

- Root;

- usuários;

- autorização;

- escopos;

- auditoria;

- associados;

- produtos;

- estoque;

- pedidos;

- itens;

- aprovação parcial;

- pagamentos;

- separação;

- entrega.

------------------------------------------------------------------------

**P1 — OPERACIONAL**

- autorização de pagamento posterior;

- venda;

- inventário;

- devolução;

- estorno;

- ajustes;

- relatórios;

- notificações.

------------------------------------------------------------------------

**P2 — GESTÃO**

- dashboards;

- indicadores;

- relatórios econômicos;

- análises;

- exportações avançadas.

------------------------------------------------------------------------

**P3 — EXPANSÃO**

- integrações;

- automações;

- novos canais;

- funcionalidades futuras.

------------------------------------------------------------------------

**19. GATES DO PROJETO**

O desenvolvimento deverá possuir gates formais.

**GATE 0**

Governança aprovada.

**GATE 1**

Fundação segura.

**GATE 2**

Cadastros estruturais.

**GATE 3**

Catálogo e estoque.

**GATE 4**

Pedidos e máquina de estados.

**GATE 5**

Financeiro.

**GATE 6**

Operação comercial.

**GATE 7**

Econômico e inventário.

**GATE 8**

Relatórios e experiência.

**GATE 9**

Migração e integrações.

**GATE 10**

Produção.

------------------------------------------------------------------------

**20. CRITÉRIO PARA AVANÇAR DE FASE**

Uma fase somente deverá avançar quando:

- requisitos principais implementados;

- regras correspondentes testadas;

- permissões testadas;

- Tenant testado;

- auditoria validada quando aplicável;

- exceções testadas;

- regressão executada quando necessária;

- pendências críticas identificadas;

- UAT executado quando exigido;

- documentação atualizada.

------------------------------------------------------------------------

**21. O QUE NÃO DEVE SER FEITO PARA “GANHAR VELOCIDADE”**

Não deverá ser adotada a estratégia de:

“Construir tudo rapidamente e corrigir depois.”

Isso é especialmente inadequado neste projeto porque os domínios possuem dependências estruturais.

Também não deverão ser utilizadas soluções temporárias silenciosas para:

- permissões;

- estados;

- estoque;

- financeiro;

- Custo Médio;

- auditoria;

- multi-tenancy.

Uma solução provisória deverá ser explicitamente classificada como provisória e possuir controle de mudança.

------------------------------------------------------------------------

**22. MARCOS DO PRODUTO**

**MARCO M1 — Plataforma Segura**

Tenant + Root + usuários + autorização + auditoria.

**MARCO M2 — Base Operacional**

Associados + produtos + catálogo + estoque.

**MARCO M3 — Loja Funcional**

Pedidos + itens + aprovação parcial + reposição.

**MARCO M4 — Operação Financeira**

Obrigações + pagamentos + saldo.

**MARCO M5 — Operação Comercial Completa**

Autorização + separação + entrega + venda.

**MARCO M6 — Controle Econômico**

Custo Médio + receita + resultado + inventário.

**MARCO M7 — Gestão**

Relatórios + dashboards + notificações.

**MARCO M8 — Dados Reais**

Migração homologada.

**MARCO M9 — Plataforma Operacional**

Homologação completa e produção.

------------------------------------------------------------------------

**23. RISCOS PRINCIPAIS DO ROADMAP**

| **Risco** | **Impacto** | **Tratamento** |
|----|----|----|
| Alteração de G0 | Crítico | Bloqueio + governança |
| Falha de isolamento Tenant | Crítico | Testes específicos |
| Permissões inadequadas | Crítico | Matriz + testes |
| Estados incorretos | Alto | Máquina de estados |
| Estoque inconsistente | Alto | Movimentos + reconciliação |
| Custo Médio incorreto | Alto | Testes matemáticos |
| Pagamento misturado com venda | Alto | Domínios separados |
| Histórico perdido | Alto | Auditoria |
| Migração incorreta | Alto | Homologação |
| Integração duplicada | Alto | Idempotência |
| Regra inventada pelo desenvolvimento | Alto | Governança |
| Falta de UAT | Alto | Gate |
| Regressão | Alto | Testes proporcionais |

------------------------------------------------------------------------

**24. DOCUMENTOS DE CONTROLE DURANTE O ROADMAP**

Além deste roadmap, deverão existir, progressivamente:

1.  Matriz de requisitos;

2.  Matriz de entidades;

3.  Matriz de permissões;

4.  Matriz de estados;

5.  Matriz de eventos;

6.  Matriz de regras de negócio;

7.  Matriz de rastreabilidade;

8.  Registro de decisões;

9.  Registro de mudanças;

10. Registro de pendências;

11. Registro de riscos;

12. Plano de testes;

13. Evidências de UAT;

14. Registro de versões.

------------------------------------------------------------------------

**25. ROADMAP NÃO É AUTORIZAÇÃO AUTOMÁTICA**

A existência de uma funcionalidade no roadmap não significa que ela esteja autorizada a ser implementada imediatamente.

A implementação deverá observar:

**Roadmap + Requisitos + Regras + Dependências + Governança + Gate**

------------------------------------------------------------------------

**26. ESTADO ATUAL**

Com base no Documento Mestre de Requisitos V1.0:

**Arquitetura**

**CONSOLIDADA**

**Requisitos**

**BASELINE ESTABELECIDA**

**Roadmap**

**ESTABELECIDO**

**Desenvolvimento**

**APTO PARA INÍCIO CONTROLADO**

**Produção**

**NÃO AUTORIZADA NESTA ETAPA**

------------------------------------------------------------------------

**27. PRÓXIMO PASSO RECOMENDADO**

Antes de iniciar a construção efetiva no Lovable, recomenda-se executar uma etapa curta de **preparação da implementação**, composta por:

**I — Matriz de Entidades**

Definir exatamente o conjunto de entidades que será utilizado na primeira versão.

**II — Matriz de Perfis e Permissões**

Definir:

**Quem pode fazer o quê, sobre qual dado e em qual escopo.**

**III — Matriz de Estados**

Transformar as máquinas conceituais em matriz operacional:

**Estado atual → Ação → Condição → Próximo estado → Permissão → Auditoria**

**IV — Matriz de Requisitos**

Relacionar:

**Requisito → Regra → Entidade → Processo → Estado → Permissão → Teste**

**V — Backlog do F1**

Somente depois disso transformar a Fase 1 em tarefas controladas para o Lovable.

------------------------------------------------------------------------

**28. PRINCÍPIO DE EXECUÇÃO NO LOVABLE**

O Lovable deverá receber tarefas controladas por fase.

Não deverá receber simultaneamente todo o roadmap para implementação autônoma.

Cada ciclo deverá possuir:

**Contexto → Escopo → Requisitos → Restrições → Implementação → Teste → Evidência → Homologação → Próxima fase**

Isso reduz o risco de alterações não autorizadas e preserva a arquitetura.

------------------------------------------------------------------------

**29. REGRA DE CONGELAMENTO**

Após a homologação de cada fase, os elementos estabilizados deverão ser classificados para congelamento conforme sua criticidade.

Especialmente:

- G0;

- multi-tenancy;

- isolamento;

- autorização;

- auditoria;

- entidades estruturais;

- contratos;

- estados já homologados.

Uma fase homologada não deverá ser alterada casualmente durante o desenvolvimento das fases seguintes.

------------------------------------------------------------------------

**30. CONCLUSÃO**

O projeto passa a possuir três níveis claramente separados:

**NÍVEL 1 — ARQUITETURA**

**DOC-001 a DOC-042**

Define a estrutura conceitual.

**NÍVEL 2 — REQUISITOS**

**Documento Mestre de Requisitos V1.0**

Define o que o sistema precisa fazer.

**NÍVEL 3 — ROADMAP**

**Roadmap Mestre V1.0**

Define em que sequência o produto deverá ser construído.

A relação passa a ser:

**ARQUITETURA → REQUISITOS → ROADMAP → IMPLEMENTAÇÃO → TESTES → UAT → RELEASE**

Esse encadeamento deverá ser preservado durante todo o projeto.

------------------------------------------------------------------------

**31. STATUS OFICIAL**

**ROADMAP MESTRE V1.0**

**APROVADO COMO BASE PARA PLANEJAMENTO DO DESENVOLVIMENTO**

Não constitui autorização para implementação irrestrita.

A implementação deverá começar pelo **F0 — Governança e Preparação**, seguida da **F1 — Fundação da Plataforma**.

As pendências identificadas deverão ser resolvidas progressivamente antes de atingir os módulos que delas dependem.

**Próximo marco operacional:**

**Preparação da F1 — Fundação da Plataforma.**
