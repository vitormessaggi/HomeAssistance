// Relógio
function atualizarRelogio() {
    const agora = new Date();
    
    // Pega as horas e minutos
    let horas = agora.getHours();
    let minutos = agora.getMinutes();

    // Adiciona um "0" na frente se for menor que 10 (ex: 09:05 em vez de 9:5)
    horas = horas < 10 ? '0' + horas : horas;
    minutos = minutos < 10 ? '0' + minutos : minutos;

    // Escreve a hora no HTML
    document.getElementById('relogio').textContent = `${horas}:${minutos}`;

    // Pega a data formatada em português (ex: "quinta-feira, 26 de março")
    const opcoesData = { weekday: 'long', day: 'numeric', month: 'long' };
    let dataFormatada = agora.toLocaleDateString('pt-BR', opcoesData);
    
    // Escreve a data no HTML
    document.getElementById('data').textContent = dataFormatada;
}

atualizarRelogio();
setInterval(atualizarRelogio, 1000);

// CLima
async function buscarClima() {
    try {
        // Coordenadas configuradas
        const lat = "-23.6666"; 
        const lon = "-46.5322";
        
        // A URL da API do Open-Meteo
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

        // Faz o pedido para a internet e espera a resposta
        const resposta = await fetch(url);
        const dados = await resposta.json();

        // Pega a temperatura exata e arredonda (ex: 24.3 vira 24)
        const temp = Math.round(dados.current_weather.temperature);
        
        // Escreve no HTML
        document.getElementById('temperatura').textContent = `${temp}ºC`;

        // Bônus: Muda o ícone baseado no código do clima que a API retorna
        const codigoClima = dados.current_weather.weathercode;
        const iconeElemento = document.getElementById('icone-clima');

        if (codigoClima === 0) {
            iconeElemento.textContent = 'sunny'; // Céu limpo
        } else if (codigoClima >= 1 && codigoClima <= 3) {
            iconeElemento.textContent = 'partly_cloudy_day'; // Nublado
        } else {
            iconeElemento.textContent = 'rainy'; // Chuva
        }

    } catch (erro) {
        console.log("Erro ao buscar o clima:", erro);
        document.getElementById('temperatura').textContent = "Erro";
    }
}
buscarClima();
setInterval(buscarClima, 1800000);


// Boões
const botoes = document.querySelectorAll('.botao');
console.log("Botões encontrados:", botoes); 
botoes.forEach(botao => {
    botao.addEventListener('click', () => {
        console.log('O botão foi clicado!'); 
        botao.classList.toggle('ativo');
    });
});