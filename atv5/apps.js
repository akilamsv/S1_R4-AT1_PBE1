//5. Crie uma rota /saudacao/:nome que receba o nome via path parameter. Receba via query parameter a hora do dia (hora) como número (0-23). A rota deve retornar uma saudação personalizada baseada na hora (ex: “Bom dia, João!”).
//Exemplo:
//GET /saudacao/Joao?hora=14 → Boa tarde, João!

const express = require('express');
const app = express();
const PORT = 8081;

//rota: /saudacao/:nome?hora=14
app.get("/saudacao/:nome", (req, res) => {
    //Pega o nome do path parameter
    const {nome} = req.params;

    //Pega a hora da query string
    const {hora} = req.query;

    //Validação: se não informar hora
    if (!hora) {
        return res.status(400).send("Informe a hora do dia como query parameter (0-23).");
    }

    //Converte para número
    const horaNum = parseInt(hora);

    //Validação: se não for número ou estiver fora do intervalo 0-23
    if (isNaN(horaNum) || horaNum < 0 || horaNum > 23) {
        return res.status(400).send("Hora inválida! Informe um número entre 0 e 23.");
    }

    //Esquema para determinar a hora
    let saudacao;
    if (horaNum >= 0 && horaNum < 12) {
        saudacao = "Bom dia";
    } else if (horaNum >= 12 && horaNum < 18) {
        saudacao = "Boa tarde";
    } else {
        saudacao = "Boa noite";
    }

    //Retorna a saudação personalizada
    res.status(200).send(`${saudacao}, ${nome}!`);
});

//Última linha SEMPRE
app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});