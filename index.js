import { Cliente } from "./Cliente.js";
import { contaCorrente } from "./ContaCorrente.js";

export let listaCliente = []
const cliente1 = listaCliente.push(new Cliente('Ricardo',11122233309));
const cliente2 = listaCliente.push(new Cliente('Alice', 88822233309));
const cliente3 = listaCliente.push(new Cliente('Mateus', 1236757));



let listaContaCorrente = []
const contaCorrenteRicardo = new contaCorrente(1001, 'Ricardo');
const contaCorrenteAlice =   new contaCorrente(1003, 'Alice');
const contaCorrenteMateus =  new contaCorrente(1002, 'Mateus');
listaContaCorrente.push(contaCorrenteRicardo)
listaContaCorrente.push(contaCorrenteAlice)
listaContaCorrente.push(contaCorrenteMateus)



const exibirContaCorrentes = () => {
   for (let i = 0; i < listaContaCorrente.length; i++) {
        console.log(listaContaCorrente[i])

    } 
}

const transferir = (da_conta, para_conta, valor) => {
    da_conta.transferir(valor, para_conta)
} 

const depositar = (na_conta, valor) => {
    na_conta.depositar(valor)
}

const sacar = (da_conta, valor) => {
    da_conta.sacar(valor)
}

console.log(contaCorrenteRicardo)
depositar(contaCorrenteRicardo, parseFloat(1621))
console.log(contaCorrenteRicardo)

console.log(contaCorrenteAlice)
transferir(contaCorrenteRicardo, contaCorrenteAlice, parseFloat(600))
console.log(contaCorrenteAlice)

sacar(contaCorrenteRicardo, 100)
console.log(contaCorrenteRicardo)

console.log(`Contas correntes total: ${contaCorrente.numeroDeContas}`)




