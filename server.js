const express = require("express")
const cors = require("cors")
const Banco = require("./banco")          

const app = express()
const banco = new Banco()

app.use(cors())
app.use(express.json())

app.listen(5151, () =>{
    console.log("Servidor on")
})

app.post("/financas", (request, response) =>{
    const {title, data, valor, tipoValor} = request.body
    const informacoes = {
        title,
        data,
        valor,
        tipoValor,
    }
    banco.inserir(informacoes)
    return response.json(informacoes)
})

app.get("/financas", async(request, response) =>{
    const lista = await banco.listar();
    return response.json(lista);
})

app.delete("/financas/:id", async(request, response) =>{
    const { id } = request.params

    const pos = await banco.buscar(id)
    console.log(pos)
    if(pos <= 0)
        return response.status(400).json({mensage: "Resultados não encontrado"})

    banco.remover(id)
    return response.json({mensage: "Removido"})
})

app.put("/financas/:id", async(request, response) =>{
    const {id} = request.params
    const {title, data, valor, tipoValor} = request.body

    const pos = await banco.buscar(id)
    console.log(pos)
    if(pos <= 0)
        return response.status(400).json({mensage: "Resultados não encontrado"})

    const container = {
        id,
        title,
        data,
        valor,
        tipoValor,
    }

    banco.atualizar(container)
    return response.json({mensage: "Resultados atualizado"})
})

app.get("/financas/:total", async (request, response) => {
    const { total } = request.params

    if (total == "ganhos") {
        const ganhos = await banco.somaGanhos();
        return response.json({ count: ganhos[0]['SUM(valor)'] });
    } else if (total == "gastos") {
        const gastos = await banco.somaGastos();
        return response.json({ count: gastos[0]['SUM(valor)'] });
    } else if (total == "valorTotal") {
        const valorTotal = await banco.somaTotal();
        return response.json({ count: valorTotal[0]['saldo_final'] });
    } else {
        return response.status(400).json({ message: "Tipo de total inválido" });
    }
});