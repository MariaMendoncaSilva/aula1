import { createInterface } from "node:readline/promises";

async function main(): Promise<void>{


     const leitor = createInterface ({
 input : process.stdin, 
 output : process.stdout
 });
 console.log("1 - Judo");
 console.log("2 - Jiu-Jitsu");
 console.log("3 - Boxe");
 console.log("4 - Muay Thai");
 const opcao: number = Number(
    await leitor.question(" escolha uma modalidade: ")
 );
}
