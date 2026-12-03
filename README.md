# IBAV Obreiros — Web v0.5
Requer API v0.6. Inclui funções e habilitações individuais. Novas funções começam sem habilitações explícitas; ausência de registro significa não habilitado. Demandas ativas positivas impedem desativação. Não altera escalas existentes.

## Web 0.6
Requer API 0.7. Calendário: modelos semanais, duração obrigatória, demandas por tipo, geração de período (até 93 dias), eventos especiais, edição e cancelamento sem atribuições. Cultos gerados preservam quantidades próprias. Não suporta cultos atravessando meia-noite. Não gera escalas.

## Web 0.7
Requer API 0.8. Configurações das nove regras existentes; validação administrativa, comparação com valores anteriores e histórico. O gerador e os módulos de trocas e indisponibilidades ainda não estão implementados. Duração sugerida de 120 minutos em modelos sem duração, salva somente mediante ação do administrador.

## Web 0.8
Histórico administrativo somente leitura, API 0.9. Filtros por período, ação e entidade; 25 registros por página. Detalhes projetados no servidor, sem credenciais. Horário de Brasília.

## Web v0.9 — Etapa 6.3
Requer API v0.12. Prévia e gravação de rascunhos, consulta por período. Não publica nem edita escalas.

## Web v0.10 — Etapa 6.4
Editar atribuições de rascunho, consultar elegíveis e motivos de bloqueio, liberar vagas e cancelar rascunhos. Requer API v0.14.

Web v0.11: validação de rascunhos, API v0.14. Testes funcionais na etapa 6.8.

## Web v0.14 — Etapas 6.6 a 6.8
Requer API v0.16. Publicação mediante validação atual, confirmação de avisos e revisão assinada. Revisões mantêm a versão anterior publicada até a substituição. Impressão em página A4, com opção Salvar como PDF do navegador; não envia arquivos ao Drive. Testes funcionais pendentes.

## Ajustes pós-etapa 6 (Web v0.14 / API v0.17)
- Acesso administrativo com persistência na sessão da aba e revalidação de autorização ao recarregar. Faça login novamente após instalar a atualização.
- Escalas: botões compactos, cores por tipo de culto, alterações locais acumuladas com um único salvamento (até 100), alerta ao sair com alterações pendentes. Alterações não salvas não sobrevivem ao recarregamento confirmado.
- PDF: impressão A4 paisagem, funções nas linhas e datas nas colunas, seções para domingos, quartas, ceia e eventos especiais; períodos longos podem ocupar mais páginas.

## Web v0.15
Impressão com cores por tipo de culto, incluindo a coluna da Santa Ceia na tabela de domingos. API v0.17 preservada.

## Web v0.16 — Área do obreiro
Requer API v0.18. Tela inicial com próxima escala, próximas atribuições, consulta de versões publicadas por período, impressão compacta colorida, atualização manual e situação das próprias solicitações. Atalhos de troca e indisponibilidade informam que a etapa 8 ainda não está disponível. Sem dependência de notificações. Testar login, sessão, consulta e logout no ambiente publicado. Os testes locais de interface foram limitados à sintaxe e aos IDs HTML; Chromium bloqueou a navegação local.

## Web v0.17 — Etapa 8
Requer API v0.19. Interface cumulativa. Indisponibilidades, ausências, substituições e trocas; administração e confirmação dos avisos antes de publicar revisões. Contorno dos títulos focados programaticamente removido; foco dos controles preservado. Atualize as escalas manualmente para consultar solicitações novas. Notificações push ainda não disponíveis.

## Web 0.18.1 — Etapa 9 consolidada
Requer API 0.20.1. Publicar todos os arquivos, inclusive manifesto, service worker e ícones. Sem central interna; contadores por seção, leitura ao consultar e pendências até resolução. Comunicados em menu próprio. Push com link por categoria; depende de configuração VAPID pública e credenciais privadas no Apps Script. Nenhum cache offline de dados pessoais. Testar dispositivos reais.

## v0.19.0
Logo oficial, favicon, ícones push e VAPID pública já configurada. Publicar todos os arquivos mantendo a estrutura. Não incluir credenciais privadas. Ícones de instalações antigas podem demorar a atualizar; reinstalação pode exigir nova ativação.
