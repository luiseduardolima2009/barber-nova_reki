# NOIR BARBER — sistema de agendamento

## Requisitos e execução
1. Instale Node.js 18 ou superior.
2. No diretório deste projeto, execute `npm install`.
3. Configure a variável de ambiente `ADMIN_PASSWORD` com uma senha forte.
   - PowerShell: `$env:ADMIN_PASSWORD="uma-senha-forte"`
   - Linux/macOS: `export ADMIN_PASSWORD="uma-senha-forte"`
4. Execute `npm start` e abra `http://localhost:3000`.
5. A área administrativa fica em `http://localhost:3000/admin.html`.

## Regras implementadas
- Segunda a sexta: 08h–18h; sábado: 08h–16h; domingo fechado.
- Slots de 15 minutos, com bloqueio calculado pela duração real de cada serviço.
- Quatro profissionais iniciais e vínculo profissional/serviço.
- Opção de qualquer barbeiro disponível.
- Feriados nacionais, estaduais do Paraná e municipais de Foz do Iguaçu, incluindo datas móveis calculadas para o ano consultado.
- Cadastro de fechamentos especiais e bloqueios gerais ou individuais.
- Reserva salva no SQLite, com transação `BEGIN IMMEDIATE` e fila de serialização no processo Node.
- Painel com consulta e cancelamento de agendamentos, configuração de preços/durações e inclusão de datas de fechamento.
- O cancelamento libera novamente o intervalo na consulta de disponibilidade.

## Banco de dados e migração
As tabelas adicionais são criadas por `sql/schema.sql` na inicialização. `db.js` faz a carga inicial idempotente de barbeiros, serviços e relações, preservando as tabelas antigas de clientes, produtos, vendas e agendamentos. Os agendamentos novos mantêm o registro legado e acrescentam os detalhes normalizados em `agendamento_detalhes`.

**Faça backup do arquivo `banco.db` antes de atualizar em uma instalação que já esteja em produção.** A aplicação não apaga os dados antigos.

## Preços
Os preços já existentes no site foram reaproveitados para corte, barba, corte+barba, luzes, pintura e sobrancelha. Para serviços sem preço prévio, o valor permanece não configurado e o sistema impede a reserva até o administrador definir o preço no painel.

## API principal
- `GET /api/servicos`
- `GET /api/barbeiros?servico_id=ID`
- `GET /api/disponibilidade?data=AAAA-MM-DD&servico_id=ID&barbeiro_id=qualquer`
- `POST /api/agendamentos`
- `POST /api/admin/login`
- `GET /api/agendamentos` (autenticado)
- `PATCH /api/agendamentos/ID/cancelar` (autenticado)
- `PUT /api/admin/servicos/ID` (autenticado)
- `POST /api/admin/feriados` e `/api/admin/bloqueios` (autenticados)

O login administrativo usa a variável `ADMIN_PASSWORD`. O token é mantido em memória e expira quando o servidor reinicia; use HTTPS em produção e configure uma senha forte.


## Fotos dos cortes e serviços

A vitrine de serviços agora apresenta cartões com imagem individual, nome, descrição, preço e atalho para agendamento. As imagens iniciais são URLs ilustrativas cadastradas na coluna `servicos.imagem`; o administrador pode substituir a URL da foto de cada serviço na área de preços e duração. A coluna é adicionada por migração compatível em bancos existentes, sem apagar os registros anteriores. A galeria de cortes já utiliza imagens individuais nos cartões.
