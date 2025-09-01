//Crie um projeto Express com quatro rotas GET, cada uma representando uma operação matemática: adição, subtração, multiplicação e divisão. Cada rota deve capturar os parâmetros numUm e numDois da URL, realizar a operação correspondente e retornar o resultado no formato de texto simples.
// Trate possíveis erros, como divisão por zero, e retorne mensagens adequadas.

const express = require('express');
const app = express();
const PORT = 8081;


//Adição
app.get("/adicao/:num1/:num2", (req, res) => {
    try {
        const num1 = parseFloat(req.params.num1);
        const num2 = parseFloat(req.params.num2);

    //parseFloat para determinar que as constantes dos numeros são valores decimais

    res.status(200).send(`O resultado da soma é igual a ${num1+num2}`);
    } catch (error) {
        console.error("Erro na conta:", error);
        res.status(500).send("Erro interno no servidor.");
        //comando para tratar erros na operação de adição
    }
});


//Subtração
app.get("/subtracao/:num1/:num2", (req, res) => {
    try {
        const num1 = parseFloat(req.params.num1);
        const num2 = parseFloat(req.params.num2);
        //parsefloat para determinar que as constantes dos numeros são valores decimais

        res.status(200).send(`O resultado da subtração é igual a ${num1 - num2}`);
    } catch (error) {
        console.error("Erro na conta:", error);
        res.status(500).send("Erro interno no servidor.");
        //comando para tratar erros na operação de subtração
    }
});


//Multiplicação
app.get("/multiplicacao/:num1/:num2", (req, res) => {
    try {
        const num1 = parseFloat(req.params.num1);
        const num2 = parseFloat(req.params.num2);
        //parsefloat para determinar que as constantes dos numeros são valores decimais

        res.status(200).send(`o resultado da multiplicação é igual a ${num1 * num2}`);
    } catch (error) {
        console.error("Erro na conta:", error);
        res.status(500).send("Erro interno no servidor.");
        //comando para tratar erros na operação de multiplicação
    }
});


//Divisão
app.get("/divisao/:num1/:num2", (req, res) => {
    try {
        const num1 = parseFloat(req.params.num1);
        const num2 = parseFloat(req.params.num2);

//parsefloat para determinar que as constantes dos numeros são valores decimais

        if (num2 === 0) {
            return res.status(400).send("não é possivel realizar divisao por 0!");
        }
        //comando para tratar erros na operação de divisão

        res.status(200).send(`O resultado da divisão é igual a ${num1 / num2}`);
    } catch (error) {
        console.error("Erro na divisão:", error);
        res.status(500).send("Erro interno no servidor.");
    }
});


//Última linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
