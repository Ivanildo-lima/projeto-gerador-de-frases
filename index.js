const frases = [
    "Acredite em você e vá em frente!",
    "Você é mais forte do que imagina.",
    "Cada passo é uma conquista.",
    "Não espere por oportunidades, crie-as!",
    "Fracasso é apenas o caminho para o sucesso.",
    "Persista, mesmo quando parecer difícil.",
    "A disciplina vence o cansaço.",
    "Você só precisa começar!",
    "Transforme seus sonhos em metas.",
    "O sucesso é a soma de pequenos esforços diários."

];

let ultimaFrase = ""; // guarda a última frase exibida

function gerarFrase() {
    let frase;

    //gera uma nova frase que seja diferente da anterior
    do {
        const numeroAleatorio = Math.floor(Math.random() * frases.length);
        frase = frases[numeroAleatorio];
    } while (frase === ultimaFrase);

    ultimaFrase = frase; // atualiza a última frase
    console.log(frase);

}

// Testando várias vezes
gerarFrase();
gerarFrase();
gerarFrase();
