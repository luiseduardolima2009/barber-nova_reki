# Validação técnica — NOIR BARBER

## Verificações estáticas
- Verificar sintaxe com `node --check server.js`, `node --check booking.js`, `node --check db.js`, `node --check public/script.js` e `node --check public/admin.js`.
- Conferir a criação das tabelas novas e os índices em `sql/schema.sql`.
- Conferir que as rotas de consulta administrativa exigem token.

## Testes funcionais a executar após `npm install`
1. Iniciar o servidor com `ADMIN_PASSWORD` configurada.
2. Criar reserva válida e confirmar a gravação em `agendamentos` e `agendamento_detalhes`.
3. Consultar disponibilidade e confirmar que o intervalo completo fica indisponível.
4. Tentar reserva sobreposta para o mesmo profissional.
5. Reservar no mesmo horário com profissional diferente.
6. Testar segunda a sexta, sábado, domingo e encerramento exato.
7. Testar feriado fixo, móvel e fechamento especial.
8. Cancelar reserva e verificar liberação.
9. Reiniciar servidor e confirmar persistência no SQLite.
10. Testar tentativas simultâneas em dois clientes.

## Limitações conhecidas
- A autenticação usa senha de ambiente e token em memória; para produção com múltiplos funcionários, implemente contas individuais, hash de senha, sessões persistentes/expiráveis, proteção CSRF e HTTPS.
- A lista de feriados é pré-cadastrada automaticamente por ano com os feriados fixos e datas móveis definidos no código; confirme o calendário oficial municipal/estadual a cada ano.
- A serialização de reservas protege concorrência dentro de uma única instância Node. Para múltiplas instâncias, mover o controle transacional para uma camada de banco com restrição/lock apropriado.
