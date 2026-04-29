import Voo from './voo.js';

const botao = document.getElementById("btnRegistrar");
const mensagemTela = document.getElementById("avisoSistema");

botao.addEventListener("click", () => {

    const codigo = document.getElementById("codigo").value;
    const origem = document.getElementById("origem").value;
    const destino = document.getElementById("destino").value;

    try {
        const voo = new Voo(codigo, origem, destino);

        mensagemTela.innerText = `Voo ${voo.codigo} cadastrado com sucesso!`;
        mensagemTela.style.color = "green";

    } catch (erro) {
        mensagemTela.innerText = erro.message;
        mensagemTela.style.color = "red";
    }

});