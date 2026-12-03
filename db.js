const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

const caminhoBanco = path.join(__dirname, "banco.db");
const caminhoSchema = path.join(__dirname, "sql", "schema.sql");

const db = new sqlite3.Database(caminhoBanco);

function executar(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.run(sql, parametros, function (erro) {
      if (erro) return reject(erro);
      resolve({ lastID: this.lastID, changes: this.changes });
    });
  });
}

function consultar(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.all(sql, parametros, (erro, linhas) => {
      if (erro) return reject(erro);
      resolve(linhas);
    });
  });
}

function consultarUm(sql, parametros = []) {
  return new Promise((resolve, reject) => {
    db.get(sql, parametros, (erro, linha) => {
      if (erro) return reject(erro);
      resolve(linha);
    });
  });
}

async function inicializarBanco() {
  await executar("PRAGMA foreign_keys = ON");
  await executar("PRAGMA busy_timeout = 5000");

  const schema = fs.readFileSync(caminhoSchema, "utf8");
  const comandos = schema
    .split(";")
    .map(sql => sql.trim())
    .filter(Boolean);

  for (const comando of comandos) {
    await executar(comando);
  }

  // Compatibilidade com bancos antigos do projeto.
  const colunas = await consultar("PRAGMA table_info(produtos)");
  const possuiImagem = colunas.some(coluna => coluna.name === "produto_imagem");

  if (!possuiImagem) {
    await executar(
      "ALTER TABLE produtos ADD COLUMN produto_imagem TEXT NOT NULL DEFAULT ''"
    );
  }

  // Migrações incrementais para cadastro profissional completo.
  const colunasBarbeiros = await consultar("PRAGMA table_info(barbeiros)");
  for (const [nome, definicao] of [["telefone", "TEXT NOT NULL DEFAULT ''"], ["descricao", "TEXT NOT NULL DEFAULT ''"]]) {
    if (!colunasBarbeiros.some(c => c.name === nome)) await executar(`ALTER TABLE barbeiros ADD COLUMN ${nome} ${definicao}`);
  }

  // Migração: imagem ilustrativa individual para cada serviço.
  const colunasServicos = await consultar("PRAGMA table_info(servicos)");
  if (!colunasServicos.some(coluna => coluna.name === "imagem")) {
    await executar("ALTER TABLE servicos ADD COLUMN imagem TEXT NOT NULL DEFAULT ''");
  }

  // Migração compatível: mantém clientes, produtos, vendas e agendamentos antigos.
  const barbeiros = await consultar("SELECT COUNT(*) AS total FROM barbeiros");
  if (!barbeiros[0].total) {
    const perfis = [
      ["Alex", "Cortes masculinos: Fade, Low/Mid/High Fade, social e tesoura"],
      ["Bruno", "Barba tradicional, desenhada, pigmentação e contorno"],
      ["Caio", "Coloração, luzes, platinado, descoloração e pintura"],
      ["Diego", "Cortes modernos, tratamentos, hidratação, progressiva e penteados"]
    ];
    for (const [nome, especialidade] of perfis) {
      await executar("INSERT INTO barbeiros(nome,especialidade) VALUES(?,?)", [nome, especialidade]);
    }
  }

  // Horários padrão para profissionais antigos; o administrador pode personalizar.
  const profissionais = await consultar("SELECT barbeiro_id FROM barbeiros");
  for (const prof of profissionais) {
    for (let dia = 1; dia <= 6; dia++) {
      await executar(
        "INSERT OR IGNORE INTO barbeiro_horarios(barbeiro_id,dia_semana,hora_inicio,hora_fim,ativo) VALUES(?,?,?,?,1)",
        [prof.barbeiro_id, dia, "08:00", dia === 6 ? "16:00" : "18:00"]
      );
    }
  }

  const catalogo = [
    ["Corte masculino",45,40],["Degradê",45,40],["Corte na tesoura",50,45],
    ["Barba",35,30],["Corte + Barba",75,60],["Sobrancelha",15,15],
    ["Pigmentação",null,30],["Luzes",130,120],["Platinado",null,150],
    ["Pintura",90,90],["Hidratação",null,40],["Progressiva",null,120]
  ];
  for (const [nome, preco, duracao] of catalogo) {
    await executar(
      "INSERT OR IGNORE INTO servicos(nome,preco,duracao_minutos) VALUES(?,?,?)",
      [nome, preco, duracao]
    );
  }
  const imagensServicos = {"Corte masculino": "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=85", "Degradê": "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=900&q=85", "Corte na tesoura": "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=900&q=85", "Barba": "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=85", "Corte + Barba": "https://images.unsplash.com/photo-1503327431567-3ab5e6e79140?auto=format&fit=crop&w=900&q=85", "Sobrancelha": "https://images.unsplash.com/photo-1593702295094-aea8c6c7b6f?auto=format&fit=crop&w=900&q=85", "Pigmentação": "https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?auto=format&fit=crop&w=900&q=85", "Luzes": "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?auto=format&fit=crop&w=900&q=85", "Platinado": "https://images.unsplash.com/photo-1620331311520-246422fd82f9?auto=format&fit=crop&w=900&q=85", "Pintura": "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&w=900&q=85", "Hidratação": "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=900&q=85", "Progressiva": "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?auto=format&fit=crop&w=900&q=85"}
  for (const [nome, imagem] of Object.entries(imagensServicos)) {
    await executar("UPDATE servicos SET imagem=? WHERE nome=? AND (imagem IS NULL OR imagem=?)", [imagem, nome, ""]);
  }
  // Especialidades iniciais: relações podem ser ajustadas no painel/API administrativa.
  const ids = await consultar("SELECT barbeiro_id,nome FROM barbeiros");
  const servs = await consultar("SELECT servico_id,nome FROM servicos");
  const porNome = new Map(servs.map(s => [s.nome,s.servico_id]));
  const grupos = [
    ["Corte masculino","Degradê","Corte na tesoura","Corte + Barba"],
    ["Barba","Pigmentação","Sobrancelha","Corte + Barba"],
    ["Luzes","Platinado","Pintura"],
    ["Corte masculino","Hidratação","Progressiva"]
  ];
  for (let i=0;i<ids.length;i++) for (const nome of grupos[i]) {
    if (porNome.has(nome)) await executar(
      "INSERT OR IGNORE INTO barbeiro_servicos(barbeiro_id,servico_id) VALUES(?,?)",
      [ids[i].barbeiro_id,porNome.get(nome)]
    );
  }
}

module.exports = {
  db,
  executar,
  consultar,
  consultarUm,
  inicializarBanco,
  caminhoBanco
};
