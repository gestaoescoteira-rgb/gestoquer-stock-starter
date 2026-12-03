# Documentação do GESTOQUE

Documentos de especificação enviados pelo responsável do projeto. Cada PDF original tem ao lado uma cópia em texto (`.txt`), extraída automaticamente para facilitar busca e leitura. Arquivos em `docs/especificacao/`.

| Documento | Tema |
| --- | --- |
| DOC-001 | Descoberta e requisitos |
| DOC-002 | Mapeamento AS-IS e TO-BE |
| DOC-003 | Requisitos funcionais, regras de negócio e matriz de autoridade |
| DOC-004 | Concepção do produto e arquitetura conceitual |
| DOC-005 | Modelo de dados conceitual e entidades (v0.2) |
| DOC-006 | Regras de negócio e processos operacionais |
| DOC-007 | Especificação funcional |
| DOC-008 | UX/UI e arquitetura de experiência |
| DOC-009 | Arquitetura funcional e matriz de módulos, permissões e escopo |
| DOC-010 | Arquitetura dos processos e máquina de estados |
| DOC-011 | Arquitetura de dados operacionais e econômicos |
| DOC-012 | Arquitetura de integração entre os domínios operacionais |
| DOC-013 | Máquina de estados de pedido e item do pedido |
| DOC-014 | Máquina de estados financeiros |
| DOC-015 | Máquina de estados de estoque |
| DOC-016 | Arquitetura de autorizações, escopos e responsabilidades |
| DOC-017 | Arquitetura de segurança, auditoria e rastreabilidade |
| DOC-018 | Arquitetura de relatórios, indicadores e acesso à informação |
| DOC-019 | Arquitetura de configuração, parametrização e personalização por tenant |
| DOC-020 | Arquitetura de catálogo, produtos, preços e histórico comercial |
| DOC-021 | Arquitetura de aquisição, custos e formação do resultado |
| DOC-022 | Arquitetura de aquisição, recebimento e movimentação de estoque |
| DOC-023 | Arquitetura de venda, entrega, baixa de estoque e reconhecimento comercial |
| DOC-024 | Arquitetura de devoluções, cancelamentos, estornos, ajustes e exceções |
| DOC-025 | Arquitetura de inventário, ajustes e conciliação de estoque |
| DOC-026 | Arquitetura de integração financeira: obrigações, pagamentos, créditos, estornos e conciliação |
| DOC-027 | Arquitetura de integração financeira externa e preparação para sistema financeiro |
| DOC-028 | Arquitetura de identificadores, referências e rastreabilidade entre sistemas |
| DOC-029 | Arquitetura de migração, importação, normalização e qualidade dos dados históricos |
| DOC-030 | Arquitetura de notificações, comunicações e eventos ao usuário — **substituído pelo DOC-035** |
| DOC-031 | Arquitetura de busca, consulta, filtragem e navegação dos dados — **substituído pelo DOC-036** |
| DOC-032 | Arquitetura de experiência operacional e fluxos de trabalho |
| DOC-033 | Arquitetura de gestão de usuários, perfis, convites, vínculos e ciclo de vida de acesso |
| DOC-034 | Arquitetura de convites, onboarding, recuperação de acesso e gestão de credenciais |
| DOC-035 | Arquitetura de notificações, comunicações e eventos ao usuário — **fonte oficial** |
| DOC-036 | Arquitetura de pesquisa, filtros, consultas e navegação de dados — **fonte oficial** |
| DOC-037 | Não existe (confirmado pelo responsável do projeto) |
| DOC-038 | Arquitetura de busca, histórico, linha do tempo e rastreabilidade da jornada operacional |
| DOC-039 | Arquitetura de documentos, comprovantes, anexos e evidências operacionais |
| DOC-040 | Arquitetura de integrações externas e interfaces de sistemas |
| DOC-041 | Arquitetura de confiabilidade, idempotência, falhas, retentativas e reconciliação |
| DOC-042 | Arquitetura de backup, recuperação, continuidade e resiliência |

## Documentos de fechamento e regras complementares

| Documento | Tema |
| --- | --- |
| FECHAMENTO DA REVISÃO ARQUITETURAL (DOC-001 a DOC-042) | Registro oficial de consolidação: decisões confirmadas, pendências, gates e próxima etapa. Ler primeiro. |
| REGRA — Escopo de acesso do solicitante aos associados | Quem pode solicitar para quais associados; validação por item do pedido |
| REGRA — Responsabilidade financeira e pagamento por associado | Obrigação financeira individualizada por associado; solicitante ≠ responsável financeiro |

## Observações sobre o acervo

- DOC-037 não existe; a numeração salta de 036 para 038.
- Notificações: a fonte oficial é o DOC-035 (mais atual); o DOC-030 fica guardado apenas como histórico. Busca e filtros: a fonte oficial é o DOC-036; o DOC-031 fica guardado apenas como histórico. Decisão do responsável do projeto.
- O arquivo do DOC-005 traz "V0.2" no nome, mas o conteúdo declara versão 0.3.

O roteiro de trabalho derivado do Fechamento está em `roadmap.md`, na raiz do projeto.
