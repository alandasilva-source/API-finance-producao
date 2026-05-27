const sqlite = require('sqlite')
const sqlite3 = require('sqlite3')

class Banco{

    constructor(){
        this.criarTabela()
    }

    async sqlConnection() {
    const banco = await sqlite.open({
        filename: 'database.db',
        driver: sqlite3.Database
    })

    return banco;

    }

    async criarTabela() {
    const banco = await this.sqlConnection();

    const tabela = `CREATE TABLE IF NOT EXISTS resultados (
                    id integer PRIMARY KEY AUTOINCREMENT,
                    title varchar(100),
                    data varchar(100),
                    valor double(100, 2),
                    tipoValor varchar(100)
                    );`;

    await banco.exec(tabela) 
    }

    async inserir(container) {
    const {title, data, valor, tipoValor} = container;
    const banco = await this.sqlConnection();
    await banco.run("INSERT INTO resultados (title, data, valor, tipoValor) values (?, ?, ?, ?)", title, data, valor, tipoValor)
    }

    async remover(id) {
    const banco = await this.sqlConnection();
    await banco.run("DELETE FROM resultados WHERE id = ?", id)
    }

    async atualizar(container) {
    const {title, data, valor, tipoValor, id} = container;
    const banco = await this.sqlConnection();
    await banco.run("UPDATE resultados SET title = ?, data = ?, valor = ?, tipoValor = ? WHERE id = ?", title, data, valor, tipoValor, id)
    }

    async listar() {
    const banco = await this.sqlConnection();
    const result = await banco.all("SELECT * FROM resultados")
    return result
    }

    async contarLinhas() {
    const banco = await this.sqlConnection();
    const result = await banco.get("SELECT COUNT(*) as count FROM resultados;");
    return result.count
    }

    async buscar(id) {
    const banco = await this.sqlConnection();
    const result = await banco.all("SELECT * FROM resultados WHERE id = ?", id);
    return result;
    }
    
    async somaGanhos() {
    const banco = await this.sqlConnection();
    const result = await banco.all("SELECT SUM(valor) FROM resultados WHERE tipoValor = 'ganho';");
    return result;
    }
        
    async somaGastos() {
    const banco = await this.sqlConnection();
    const result = await banco.all("SELECT SUM(valor) FROM resultados WHERE tipoValor = 'gasto';");
    return result;
    }

    async somaTotal() {
    const banco = await this.sqlConnection();
    const result = await banco.all("SELECT SUM(CASE WHEN tipovalor = 'ganho' THEN valor ELSE -valor END) AS saldo_final FROM resultados;");
    return result;
    }
}


module.exports = Banco;