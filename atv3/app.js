//3. Crie uma rota /operacao/:tipo onde o tipo é a operação matemática (soma, subtracao, multiplicacao, divisao). Os números numUm e numDois serão passados via query parameters. A rota deve executar a operação e retornar o resultado.

const express = require("express");
const app = express();
const PORT = 8081;

//Rota: /operacao/:tipo?numUm=10&numDois=5
app.get("/operacao/:tipo", (req, res) => {
    const {tipo} = req.params;      
    //Pega o tipo da operação (rota)
    const {numUm, numDois} = req.query; 
    //Pega os números (query)

    //Validação
    if (!numUm || !numDois) {
        return res.status(400).send("Informe os parâmetros numUm e numDois na query.");
    }
   
    const n1 = parseFloat(numUm);
    const n2 = parseFloat(numDois);
    //Converte os valores recebidos (que chegam como texto) para números

    if (isNaN(n1) || isNaN(n2)) {
        return res.status(400).send("numUm e numDois devem ser números válidos.");
    }
    //Verifica se os dois valores realmente são números

    let resultado;

    //Escolhe a operação com base no parâmetro":tipo"
    switch (tipo) {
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
                return res.status(400).send("Não é possível dividir por 0!");
                //Verifica se o divisor não é zero antes de dividir
            }
            resultado = n1 / n2;
            break;
        default:
            return res.status(400).send("Operação inválida. Use: soma, subtracao, multiplicacao ou divisao.");
    }

    res.status(200).send(`O resultado da ${tipo} é ${resultado}`);
});

//Última linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});