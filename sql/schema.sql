PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS clientes (
    cliente_id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_cpf TEXT NOT NULL UNIQUE,
    cliente_telefone TEXT NOT NULL,
    cliente_nome TEXT NOT NULL,
    cliente_bairro TEXT NOT NULL,
    cliente_cidade TEXT NOT NULL,
    cliente_uf TEXT NOT NULL,
    cliente_logradouro TEXT NOT NULL,
    cliente_numero_residencia TEXT NOT NULL,
    cliente_cep TEXT NOT NULL,
    cliente_email TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS produtos (
    produto_id INTEGER PRIMARY KEY AUTOINCREMENT,
    produto_nome TEXT NOT NULL,
    produto_categoria TEXT NOT NULL,
    produto_preco REAL NOT NULL,
    produto_estoque INTEGER NOT NULL,
    produto_descricao TEXT NOT NULL,
    produto_imagem TEXT NOT NULL DEFAULT ''
);

CREATE TABLE IF NOT EXISTS movimento (
    movimento_id INTEGER PRIMARY KEY AUTOINCREMENT,
    cliente_id INTEGER NOT NULL,
    movimento_data TEXT NOT NULL,
    movimento_valor REAL NOT NULL,
    FOREIGN KEY(cliente_id) REFERENCES clientes(cliente_id) ON DELETE CASCADE
);

CREATE TABLE IF NOT EXISTS item_movimento (
    item_id INTEGER PRIMARY KEY AUTOINCREMENT,
    movimento_id INTEGER NOT NULL,
    produto_id INTEGER NOT NULL,
    item_numero INTEGER NOT NULL,
    item_quantidade INTEGER NOT NULL,
    item_desconto REAL NOT NULL,
    item_valor REAL NOT NULL,
    FOREIGN KEY(movimento_id) REFERENCES movimento(movimento_id) ON DELETE CASCADE,
    FOREIGN KEY(produto_id) REFERENCES produtos(produto_id) ON DELETE CASCADE
);


CREATE TABLE IF NOT EXISTS agendamentos (
    agendamento_id INTEGER PRIMARY KEY AUTOINCREMENT,
    nome TEXT NOT NULL,
    servico TEXT NOT NULL,
    data TEXT NOT NULL,
    hora TEXT NOT NULL,
    observacoes TEXT NOT NULL DEFAULT '',
    criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

-- NOIR BARBER: regras de negócio e agendamento profissional
CREATE TABLE IF NOT EXISTS barbeiros (
  barbeiro_id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  foto TEXT NOT NULL DEFAULT '',
  especialidade TEXT NOT NULL,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1))
);
CREATE TABLE IF NOT EXISTS servicos (
  servico_id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL UNIQUE,
  descricao TEXT NOT NULL DEFAULT '',
  imagem TEXT NOT NULL DEFAULT '',
  preco REAL CHECK (preco IS NULL OR preco >= 0),
  duracao_minutos INTEGER NOT NULL CHECK (duracao_minutos > 0),
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1))
);
CREATE TABLE IF NOT EXISTS barbeiro_servicos (
  barbeiro_id INTEGER NOT NULL,
  servico_id INTEGER NOT NULL,
  PRIMARY KEY (barbeiro_id, servico_id),
  FOREIGN KEY (barbeiro_id) REFERENCES barbeiros(barbeiro_id),
  FOREIGN KEY (servico_id) REFERENCES servicos(servico_id)
);
CREATE TABLE IF NOT EXISTS feriados (
  feriado_id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  data TEXT NOT NULL,
  tipo TEXT NOT NULL CHECK (tipo IN ('nacional','estadual','municipal','especial')),
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1)),
  liberado INTEGER NOT NULL DEFAULT 0 CHECK (liberado IN (0,1)),
  UNIQUE(data,nome)
);
CREATE TABLE IF NOT EXISTS bloqueios (
  bloqueio_id INTEGER PRIMARY KEY AUTOINCREMENT,
  barbeiro_id INTEGER,
  data TEXT NOT NULL,
  hora_inicio TEXT,
  hora_fim TEXT,
  motivo TEXT NOT NULL,
  tipo TEXT NOT NULL DEFAULT 'fechamento',
  FOREIGN KEY (barbeiro_id) REFERENCES barbeiros(barbeiro_id)
);
CREATE TABLE IF NOT EXISTS usuarios_admin (
  usuario_id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  senha_hash TEXT NOT NULL,
  tipo_acesso TEXT NOT NULL DEFAULT 'admin',
  ativo INTEGER NOT NULL DEFAULT 1
);
CREATE TABLE IF NOT EXISTS clientes_agenda (
  cliente_id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT NOT NULL,
  telefone TEXT NOT NULL,
  email TEXT,
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  UNIQUE(telefone)
);
CREATE TABLE IF NOT EXISTS agendamento_detalhes (
  agendamento_id INTEGER PRIMARY KEY,
  cliente_id INTEGER NOT NULL,
  barbeiro_id INTEGER NOT NULL,
  servico_id INTEGER NOT NULL,
  data TEXT NOT NULL,
  hora_inicio TEXT NOT NULL,
  hora_fim TEXT NOT NULL,
  valor REAL,
  duracao_minutos INTEGER NOT NULL,
  status TEXT NOT NULL DEFAULT 'confirmado' CHECK(status IN ('confirmado','cancelado','concluido','pendente')),
  criado_em TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (agendamento_id) REFERENCES agendamentos(agendamento_id) ON DELETE CASCADE,
  FOREIGN KEY (cliente_id) REFERENCES clientes_agenda(cliente_id),
  FOREIGN KEY (barbeiro_id) REFERENCES barbeiros(barbeiro_id),
  FOREIGN KEY (servico_id) REFERENCES servicos(servico_id)
);
CREATE INDEX IF NOT EXISTS idx_agenda_data_barbeiro ON agendamento_detalhes(data, barbeiro_id, hora_inicio, hora_fim);
CREATE INDEX IF NOT EXISTS idx_agenda_cliente ON agendamento_detalhes(cliente_id);
CREATE INDEX IF NOT EXISTS idx_bloqueios_data ON bloqueios(data, barbeiro_id);


-- Cadastro completo de profissionais e expediente individual
CREATE TABLE IF NOT EXISTS barbeiro_especialidades (
  barbeiro_id INTEGER NOT NULL,
  especialidade TEXT NOT NULL,
  PRIMARY KEY (barbeiro_id, especialidade),
  FOREIGN KEY (barbeiro_id) REFERENCES barbeiros(barbeiro_id) ON DELETE CASCADE
);
CREATE TABLE IF NOT EXISTS barbeiro_horarios (
  horario_id INTEGER PRIMARY KEY AUTOINCREMENT,
  barbeiro_id INTEGER NOT NULL,
  dia_semana INTEGER NOT NULL CHECK (dia_semana BETWEEN 0 AND 6),
  hora_inicio TEXT,
  hora_fim TEXT,
  ativo INTEGER NOT NULL DEFAULT 1 CHECK (ativo IN (0,1)),
  UNIQUE (barbeiro_id, dia_semana),
  FOREIGN KEY (barbeiro_id) REFERENCES barbeiros(barbeiro_id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_barbeiro_horarios ON barbeiro_horarios(barbeiro_id, dia_semana, ativo);
