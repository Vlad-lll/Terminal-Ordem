// Função principal que rola os dados
function rolarDados() {
    // 1. Pede para o usuário digitar qual atributo ele quer testar
    let atributoEscolhido = prompt("Qual atributo testar? (Digite: agi, int, vig, pre ou for)").toLowerCase();

    // 2. Mapeia a sigla digitada para o ID correto lá do HTML
    let idsAtributos = {
        'agi': 'atrAgi',
        'int': 'atrInt',
        'vig': 'atrVig',
        'pre': 'atrPre',
        'for': 'atrFor'
    };

    // Se o usuário digitar errado, avisa no log e cancela
    if (!idsAtributos[atributoEscolhido]) {
        adicionarAoLog("> ERRO_DE_SISTEMA: Atributo [" + atributoEscolhido + "] não reconhecido.");
        return;
    }

    // 3. Pega o valor (número) que está na caixinha daquele atributo
    let valorAtributo = parseInt(document.getElementById(idsAtributos[atributoEscolhido]).value);

    let dadosRolados = [];
    let resultadoFinal = 0;
    let qtdDados = valorAtributo;

    // 4. A REGRA DO ORDEM PARANORMAL
    if (valorAtributo === 0) {
        // Regra da desvantagem (Atributo 0): Rola 2 dados e pega o PIOR
        qtdDados = 2;
        for (let i = 0; i < qtdDados; i++) {
            dadosRolados.push(Math.floor(Math.random() * 20) + 1); // Rola um d20 (1 a 20)
        }
        resultadoFinal = Math.min(...dadosRolados); // Pega o menor número do array
    } else {
        // Regra normal: Rola X dados baseados no atributo e pega o MAIOR
        for (let i = 0; i < qtdDados; i++) {
            dadosRolados.push(Math.floor(Math.random() * 20) + 1);
        }
        resultadoFinal = Math.max(...dadosRolados); // Pega o maior número do array
    }

    // 5. Monta a mensagem que vai aparecer na tela
    let mensagem = `> TESTE DE ${atributoEscolhido.toUpperCase()}_ (Rolou ${qtdDados}d20): [${dadosRolados.join(" | ")}] -> RESULTADO: ${resultadoFinal}`;

    // Adiciona um efeitinho extra para Críticos e Desastres
    if (resultadoFinal === 20 && valorAtributo > 0) {
        mensagem += " [SUCESSO EXTREMO! ★]";
    } else if (resultadoFinal === 1 && valorAtributo > 0) {
        mensagem += " [FALHA CRÍTICA! ☠️]";
    }

    // 6. Manda a mensagem para o terminal
    adicionarAoLog(mensagem);
}

// Função auxiliar que escreve no log verde da tela
function adicionarAoLog(mensagem) {
    let logBox = document.getElementById("logTerminal");
    let novaLinha = document.createElement("p");
    
    novaLinha.innerText = mensagem;

    // Se a mensagem for de erro ou falha crítica, a linha fica vermelha
    if (mensagem.includes("FALHA CRÍTICA") || mensagem.includes("ERRO_DE_SISTEMA")) {
        novaLinha.style.color = "#ff3333";
        novaLinha.style.textShadow = "0 0 5px rgba(255, 51, 51, 0.5)";
    }

    logBox.appendChild(novaLinha);
    
    // Faz o "scroll" da caixinha descer automaticamente para a última mensagem
    logBox.scrollTop = logBox.scrollHeight;
}