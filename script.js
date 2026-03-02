// Função principal que configura o dashboard ao carregar a página
function carregar() {
    const agora = new Date(); // Cria um objeto de data com as informações atuais
    const hora = agora.getHours(); // Extrai apenas a hora (0-23)
    const mensagem = document.getElementById('mensagem');
    const foto = document.getElementById('foto'); 
    const horaTexto = document.getElementById('hora');

    // 1. Simulação Dinâmica de Temperatura
    // Gera um número aleatório entre 15 e 32 para simular um sensor de clima
    const temperatura = Math.floor(Math.random() * (32 - 15) + 15);
    document.getElementById('temp').innerHTML = `Temperatura atual: ${temperatura}°C`;

    // Exibe a hora atual para o usuário
    horaTexto.innerHTML = `Agora são ${hora} horas`;

    // 4. Mudança de Layout Dinâmico (Lógica de Período do Dia)
    if (hora >= 0 && hora < 12) {
        // Configuração para Manhã
        mensagem.innerHTML = "Bom dia!";
        foto.src = "imagens/manha.png";
        document.body.style.background = "linear-gradient(135deg, #FFDEE9, #B5FFFC)";
    } else if (hora >= 12 && hora < 18) {
        // Configuração para Tarde
        mensagem.innerHTML = "Boa tarde!";
        foto.src = "imagens/tarde.png";
        document.body.style.background = "linear-gradient(135deg, #b46820ff, #250b9cff)";
    } else {
        // Configuração para Noite
        mensagem.innerHTML = "Boa noite!";
        foto.src = "imagens/noite.png";
        document.body.style.background = "linear-gradient(135deg, #2c3e50, #000000)";
    }

    // 5. Implementação de Alerta Programado (Delay)
    // Executa uma função após 5000 milissegundos (5 segundos)
    setTimeout(function() {
        alert("Lembrete: Continue focado no seu objetivo!");
    }, 5000);
}

// 3. Lógica da Calculadora de Soma
function calcular() {
    // Number() converte o texto do input em número para evitar que '1'+'1' vire '11'
    const n1 = Number(document.getElementById('v1').value);
    const n2 = Number(document.getElementById('v2').value);
    const res = n1 + n2;
    
    // Insere o resultado final no elemento <span>
    document.getElementById('resultado').innerHTML = `Resultado: ${res}`;
}

// Garante que a função 'carregar' seja executada assim que o navegador terminar de ler o HTML
window.onload = carregar;
