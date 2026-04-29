class Voo {
    constructor(codigo, origem, destino) {

        if (!codigo || codigo.trim() === "") {
            throw new Error("Erro: o voo precisa ter um código.");
        }

        if (!origem || origem.trim() === "") {
            throw new Error("Erro: informe a cidade de origem.");
        }

        if (!destino || destino.trim() === "") {
            throw new Error("Erro: informe a cidade de destino.");
        }

        if (origem === destino) {
            throw new Error("Erro: origem e destino não podem ser iguais.");
        }

        this.codigo = codigo;
        this.origem = origem;
        this.destino = destino;
    }
}

export default Voo;