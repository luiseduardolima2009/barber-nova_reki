# NOIR BARBER — Site e sistema de agendamento

Projeto existente da NOIR BARBER, com site público, agendamento conectado ao SQLite e painel administrativo.

## Tecnologias
- Node.js (servidor HTTP e API)
- SQLite (`sqlite3`)
- HTML, CSS e JavaScript no front-end

## Requisitos
- Node.js 18 ou superior
- npm

## Instalação e execução
1. Abra o terminal nesta pasta do projeto.
2. Instale as dependências:

```bash
npm install
```

3. Configure a senha administrativa. No Windows PowerShell:

```powershell
$env:ADMIN_PASSWORD="coloque-uma-senha-forte"
npm start
```

No macOS/Linux:

```bash
ADMIN_PASSWORD="coloque-uma-senha-forte" npm start
```

4. Acesse `http://localhost:3000` e o painel em `http://localhost:3000/admin.html`.

O banco `banco.db` é criado automaticamente na primeira inicialização. O projeto executa migrações incrementais e preserva tabelas e registros existentes. Faça uma cópia de segurança do arquivo `banco.db` antes de atualizar uma instalação em produção.

## Funcionalidades
- Cadastro de agendamentos no banco de dados, sem redirecionamento para WhatsApp.
- Validação no servidor de datas e horários passados, feriados, fechamentos, expediente individual e conflitos de duração.
- Disponibilidade vinculada ao serviço e ao barbeiro selecionado.
- Cadastro, edição e ativação/desativação de barbeiros.
- Especialidades, serviços realizados, telefone, apresentação, foto e horários semanais individuais.
- Upload de fotos JPG, PNG ou WEBP (até 3 MB por imagem) ou uso de URL HTTPS.
- Edição de preço, duração e imagem individual de cada serviço.
- Agendamentos antigos preservados, inclusive quando o profissional é desativado.

## Regras de calendário
O sistema usa o fuso `America/Sao_Paulo`. A lista automática de datas inclui feriados nacionais, estaduais do Paraná e municipais de Foz do Iguaçu, além de datas móveis cadastradas como especiais. Fechamentos adicionais podem ser cadastrados no painel. Confirme e ajuste o calendário municipal/estadual de cada ano no painel administrativo, pois decretos locais e pontos facultativos podem mudar.

## Segurança
- O painel exige `ADMIN_PASSWORD` configurada no ambiente.
- As rotas administrativas exigem token de sessão.
- A validação de agendamento é feita no back-end dentro de transação SQLite.
- Imagens são validadas por formato e tamanho.

## Estrutura principal
- `server.js`: servidor HTTP e rotas da aplicação.
- `booking.js`: regras de agendamento, disponibilidade e rotas administrativas.
- `db.js`: inicialização e migrações do banco.
- `sql/schema.sql`: tabelas e relacionamentos.
- `public/index.html`, `public/script.js`, `public/style.css`: site público.
- `public/admin.html`, `public/admin.js`: painel administrativo.
