import { Cliente } from "./Cliente.js";
import { listaCliente } from "./index.js";

export class contaCorrente {
    static numeroDeContas = 0;
    agencia;
    _cliente;
    _saldo = 0;



    set cliente(novoValor) {
       if (novoValor instanceof Cliente) {
            this._cliente = novoValor;
            listaContaCorrente.push(contaCorrente)
        }
    }

    get cliente() {
        return this._cliente;
    }

    get saldo() {
        return this._saldo;
    }



    constructor(agencia, cliente) {
        this.agencia = agencia;
        this._cliente = cliente;
        contaCorrente.numeroDeContas += 1
    }



    sacar(valor) {
        if (this._saldo >= valor) {
            this._saldo -= valor;
            return valor;
        }
    };

    depositar(valor) {
        if (valor < 1 ) return
             this._saldo += valor;
       
    }

    transferir(valor, conta) {
        let quantia = this.sacar(valor);
        console.log(quantia)
        conta.depositar(quantia);
    }
    
    
}
