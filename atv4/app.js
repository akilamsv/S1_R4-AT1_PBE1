//4. Crie uma rota /ano/:ano que receba o ano via path parameter. A rota deve verificar se o ano é bissexto ou não e retornar uma mensagem adequada.

const express = require("express");
const app = express();
const PORT = 8081;

//rota:
//Formato: /ano/:ano
//Exemplo: /ano/2024
app.get("/ano/:ano", (req, res) => {
    //Pega o ano do path parameter
    const {ano} = req.params;

    //Converte o ano para número
    const anoNum = parseInt(ano);

    //Validação: se não for um número válido
    if (isNaN(anoNum)) {
        return res.status(400).send("Informe um ano válido.");
    }

    //Um ano é bissexto deve ser:
    //divisível por 4 e não divisível por 100, exceto se divisível por 400
    const bissexto = (anoNum % 4 === 0 && anoNum % 100 !== 0) || (anoNum % 400 === 0);

    //Retorna a mensagem adequada
    if (bissexto) {
        res.status(200).send(`O ano ${anoNum} é bissexto`);
    } else {
        res.status(200).send(`O ano ${anoNum} não é bissexto`);
    }
});

//Última linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});