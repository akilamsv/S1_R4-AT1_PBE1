//6. Crie uma rota /imc que receba peso e altura via query parameters. Calcule o Índice de Massa Corporal (IMC) e retorne o resultado com a classificação (baixo peso, normal, sobrepeso, obesidade).

//Exemplo:
//GET /imc?peso=70&altura=1.75 → IMC: 22.86 - Peso normal

const express = require("express");
const app = express();
const PORT = 8081;

//rota: /imc?peso=70&altura=1.75

app.get("/imc", (req, res) => {
    //Pega os parâmetros da query string
    const {peso, altura} = req.query;

    //Validação: se não informar peso ou altura
    if (!peso || !altura) {
        return res.status(400).send("Informe peso e altura como query parameters.");
    }

    //Converte para números
    const pesoNum = parseFloat(peso);
    const alturaNum = parseFloat(altura);

    //Validação: se não forem números válidos
    if (isNaN(pesoNum) || isNaN(alturaNum) || alturaNum <= 0) {
        return res.status(400).send("Peso e altura devem ser números válidos e altura > 0.");
    }

    //Cálculo do IMC
    const imc = pesoNum/(alturaNum * alturaNum);
    const imcFixado = imc.toFixed(2); // limita a 2 casas decimais

    //Classificação do IMC
    let classificacao;
    if (imc < 18.5) {
        classificacao = "baixo peso";
    } else if (imc >= 18.5 && imc < 25) {
        classificacao = "peso normal";
    } else if (imc >= 25 && imc < 30) {
        classificacao = "sobrepeso";
    } else {
        classificacao = "obesidade";
    }

    //Retorna o resultado
    res.status(200).send(`IMC: ${imcFixado} || Você possui ${classificacao}`);
});

//ultima linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});