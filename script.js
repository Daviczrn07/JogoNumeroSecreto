alert('Olá bem vindo ao jogo do número secreto!');
let chute; 
let numeroMaximo = parseInt(prompt("Digite o numero maximo para o jogo"))
let numeroSecreto = parseInt(Math.random() * numeroMaximo + 1);
let tentativas = 0;
let palavraTentativa
while(chute != numeroSecreto){
    chute = parseInt(prompt(`Digite um número entre 1 e ${numeroMaximo}`));
    tentativas++;
    if(chute == numeroSecreto){
        break;
    }
    else{
        let palavraMaiorMenor = chute < numeroSecreto ? "maior" : "menor";
        alert(`o número secreto é ${palavraMaiorMenor}`);
        }

}
palavraTentativa = tentativas > 1 ? "tentativas" : "tentativa";
alert(`Parabéns você acertou o número secreto com ${tentativas}${palavraTentativa}!`);