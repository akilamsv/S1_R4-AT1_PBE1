//Crie uma rota /calculadora que receba os parâmetros via query: operacao (valores possíveis: soma, subtracao, multiplicacao, divisao);
//numUm e numDois (números para operação);
//A rota deve processar os parâmetros e retornar o resultado da operação solicitada.
//GET /calculadora?operacao=soma&numUm=4&numDois=6 → Retorna Resultado: 10

const express = require("express");
const app = express();
const PORT = 8081;

//Rota /calculadora com query parameters
//Exemplo: /calculadora?operacao=soma&numUm=4&numDois=6
app.get("/calculadora", (req, res) => {
    const { operacao, numUm, numDois } = req.query;

    //Verificação dos parâmetros obrigatórios
    if (!operacao || !numUm || !numDois) {
        return res.status(400).send("Parâmetros obrigatórios: operacao, numUm, numDois.");
    }

    const n1 = parseFloat(numUm);
    const n2 = parseFloat(numDois);

    //Verificação se são números válidos
    if (isNaN(n1) || isNaN(n2)) {
        return res.status(400).send("numUm e numDois devem ser números válidos.");
    }

    let resultado;
    
    switch (operacao) {
        case "soma":
            resultado = n1 + n2;
            break;

        case "subtracao":
            resultado = n1 - n2;
            break;

        case "multiplicacao":
            resultado = n1 * n2;
            break;

        case "divisao":
            if (n2 === 0) {
                return res.status(400).send("Não é possível realizar divisão por 0!");
            }
            resultado = n1 / n2;
            break;

        default:
            return res.status(400).send("Operação inválida. Use: soma, subtracao, multiplicacao ou divisao.");
    }

    //Resposta final
    res.status(200).send(`O resultado é igual a ${resultado}`);
});

//Última linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});