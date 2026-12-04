# Documentação do GESTOQUE

A documentação tem três níveis, nesta ordem de leitura: **Arquitetura → Requisitos → Roadmap → Implementação**.

## Documentos mestre (`docs/mestre/`)

Base para o desenvolvimento controlado. Os documentos mestres oficiais são os PDFs mantidos no repositório institucional `gestaoescoteira-rgb/gestoque`. Cópias DOCX e extrações textuais são auxiliares de leitura e trabalho, sem autoridade independente.

| Documento | Versão | Papel |
| --- | --- | --- |
| 000_1 — Documento Mestre de Requisitos | 1.0 | Fonte de referência dos requisitos de negócio e de sistema |
| 000_2 — Roadmap Mestre de Desenvolvimento | 1.0 | Sequência de construção, fases F0 a F10, gates e marcos |
| 000_3 — Matriz Operacional de Implementação | 1.0 | Controle por domínio: entidades, regras, estados, permissões, testes, evidências e bloqueios |
| 000_4 — Matriz de Perfis, Permissões e Escopos (MAT-036) | V0.1 | Perfis, permissões e escopos — em consolidação, ainda não congelada |

Em caso de divergência, prevalecem os PDFs mestres oficiais do repositório institucional.

## Governança e controle (`docs/governanca/`)

Registros operacionais derivados dos documentos oficiais. Não substituem nem alteram os documentos mestres ou as especificações de origem.

| Controle normativo REG-F0-001 | Documento / evidência | Finalidade |
| --- | --- | --- |
| F0-CTL-002 | [Registro histórico de Decisões Confirmadas](governanca/F0-CTL-004_REGISTRO_DE_DECISOES_CONFIRMADAS.md) | F0.2 — consolida decisões e princípios protegidos. O código no nome do arquivo é identificador histórico legado. |
| F0-CTL-003 | [Registro histórico de Pendências e Validações](governanca/F0-CTL-005_REGISTRO_DE_PENDENCIAS.md) | F0.3 — centraliza questões pendentes, validações e dependências. O código no nome do arquivo é identificador histórico legado. |
| F0-CTL-004 | [M-GOV-001 v1.0](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/README.md) | Matriz institucional aprovada de governança G0–G4; fonte e status registrados no índice institucional. |

A correspondência completa entre códigos normativos e nomes históricos está em [REGISTRO_DE_CORRESPONDENCIA_CONTROLES_F0.md](governanca/REGISTRO_DE_CORRESPONDENCIA_CONTROLES_F0.md). Os nomes e conteúdos dos arquivos históricos foram preservados para não quebrar links nem apagar histórico.

Os controles F0-CTL-001 e F0-CTL-005 a F0-CTL-008 mantêm o escopo definido no REG-F0-001. A aprovação documental do M-GOV-001 não comprova congelamento técnico nem encerra automaticamente F0-CTL-004.

- **MUD-2026-004 — Registro de Mudança:** [backend inicial e banco fictício em memória para F1.1](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/MUD-2026-004_F1_1_BACKEND_E_BANCO_FICTICIO.md).

- **VER-2026-004 — Registro de Versão:** [commit F1.1 sincronizado e validado, aguardando homologação](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/VER-2026-004_F1_1_BACKEND_E_BANCO_FICTICIO.md).

## Arquitetura conceitual (`docs/especificacao/`) — Nível 1

Documentos de especificação e extrações auxiliares. A fonte de autoridade, status e formato oficial de cada documento é o índice do repositório institucional: [gestoque/docs/README.md](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/README.md).

As extrações em texto facilitam busca e leitura, mas não substituem os PDFs oficiais. Em caso de divergência, prevalece a fonte oficial identificada no índice institucional.

## Documentos de fechamento e regras complementares

Consultar o índice institucional para a relação oficial e os status dos documentos: [Documentação oficial do GESTOQUE](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/README.md).

## Observações sobre o acervo

- DOC-037 não existe; a numeração salta de 036 para 038.
- Notificações: a fonte oficial é o DOC-035; o DOC-030 fica guardado como histórico. Busca e filtros: a fonte oficial é o DOC-036; o DOC-031 fica guardado como histórico.
- O arquivo do DOC-005 traz "V0.2" no nome, mas o conteúdo declara versão 0.3.
- A numeração dos controles F0 deve seguir o REG-F0-001 do repositório institucional, e não os códigos legados presentes nos nomes dos dois primeiros arquivos de governança publicados neste repositório.

O acompanhamento das fases do Roadmap Mestre está em `roadmap.md`, na raiz do projeto.


## Decisão vigente para início da implementação

A F1 — Fundação da Plataforma está autorizada para início por decisão expressa do proprietário em 2026-12-03. A autorização excepcional, sem avaliação retrospectiva de evidências da implementação anterior e sem declaração de encerramento operacional integral da F0, está registrada na [DEC-F0-003](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/especificacao/DEC-F0-003_AUTORIZACAO_EXCEPCIONAL_DE_ABERTURA_DA_F1.md) e no [MUD-2026-001](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/MUD-2026-001_REGISTRO_DE_ABERTURA_EXCEPCIONAL_DA_F1.md).

Os fundamentos G0, as pendências que bloqueiam componentes específicos, a homologação formal da F1 pelo proprietário e a publicação manual em Produção permanecem obrigatórios.


## Primeira entrega técnica registrada — F1.1

- [MUD-2026-002 — Registro de Mudança](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/MUD-2026-002_REGISTRO_DA_PRIMEIRA_ENTREGA_F1_1.md): escopo, limites, aprovações e commits da primeira fatia técnica de multi-tenancy simulada.
- [VER-2026-002 — Registro de Versão](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/VER-2026-002_REGISTRO_DA_PRIMEIRA_ENTREGA_F1_1.md): identifica a versão de Desenvolvimento sincronizada com o Lovable, sem homologação ou publicação em Produção.


## Evolução F1.1 — atribuição do Tenant pelo contexto

- [MUD-2026-003 — Registro de Mudança](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/MUD-2026-003_F1_1_ATRIBUICAO_DE_TENANT_E_TESTES.md): alteração, limites arquiteturais e resultados das verificações.
- [VER-2026-003 — Registro de Versão](https://github.com/gestaoescoteira-rgb/gestoque/blob/main/docs/governanca/VER-2026-003_F1_1_ATRIBUICAO_DE_TENANT.md): versão sincronizada com Lovable, ainda não homologada.
