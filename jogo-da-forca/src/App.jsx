import React, { useState, useEffect } from 'react';
import mascote from './assets/mascote.png';
import braco1Mascote from './assets/braco-1-mascote.png';
import braco2Mascote from './assets/braco-2-mascote.png';
import perna1Mascote from './assets/perna-1-mascote.png';
import perna2Mascote from './assets/perna-2-mascote.png';
import cabecaMascote from './assets/cabeca-mascote.png';
import './App.css';

export default function App() {

// Lista de palavras que o jogo pode sortear
  const palavras = [
    'java', 'python', 'javascript', 'computador', 'servidor', 'banco de dados', 'algoritmo',
    'inteligencia artificial', 'maquina virtual', 'html', 'css', 'php', 'golang', 'ruby',
    'swift', 'kotlin', 'typescript', 'arduino', 'processador', 'linux', 'windows', 'macos',
    'android', 'ios', 'chatbot', 'aplicativo', 'backend', 'frontend', 'fullstack', 'gato',
    'cachorro', 'leao', 'tigre', 'elefante', 'girafa', 'panda', 'urso', 'aquila', 'coruja',
    'cavalo', 'camelo', 'golfinho', 'tubarao', 'baleia', 'peixe palhaco', 'polvo', 'cobra',
    'jacare', 'papagaio', 'lagarto', 'hamster', 'galinha', 'patinho', 'ovelha', 'cabrito',
    'banana', 'maca', 'laranja', 'morango', 'manga', 'uva', 'abacaxi', 'melancia', 'pera',
    'limao', 'cereja', 'kiwi', 'pessego', 'goiaba', 'maracuja', 'framboesa', 'abacate',
    'acerola', 'ameixa', 'figo', 'jabuticaba', 'pitanga', 'carambola', 'caju', 'engenheiro de software',
    'programador', 'desenvolvedor web', 'cientista de dados', 'analista de sistemas', 'designer grafico',
    'engenheiro civil', 'professor', 'medico', 'enfermeiro', 'advogado', 'contador', 'cozinheiro',
    'fotografo', 'policial', 'bombeiro', 'motorista', 'piloto', 'astronauta', 'biologo', 'quimico',
    'fisico', 'matematico', 'psicologo', 'zootecnista', 'veterinario', 'geologo', 'produtor rural',
    'jardineiro', 'programador de jogos', 'engenheiro de redes', 'operador de computador'
  ];

// palavra que o jogador tem que adivinhar
const [palavraSorteada, setPalavraSorteada] = useState('');
// letras que o jogador já clicou/tentou
const [letrasTentadas, setLetrasTentadas] = useState([]); 
// quantos erros o jogador já cometeu (começa em 0)
const [erros, setErros] = useState(0); 
// limite de erros para perder
const maxErros = 5;

// imagens que aparecem a cada erro
const imagensErros = [                                      
  braco1Mascote,
  braco2Mascote,
  perna1Mascote,
  perna2Mascote,
  cabecaMascote
];

// useEffect é como um gatilho que faz o código rodar sozinho em certos momentos
// Se colocar [] (um array vazio) no final, ele só vai rodar uma vez, 
// quando o componente aparecer na tela pela primeira vez (carregar pela primeira vez).
// ou seja: ele vai escolher uma palavra aleatória quando o jogo começar,
// e não vai mudar depois disso (só se recarregar a página).
useEffect(() => {
  const indiceAleatorio = Math.floor(Math.random() * palavras.length);
  setPalavraSorteada(palavras[indiceAleatorio].toLowerCase());
}, []);
//Math.random gera um número aleatório entre 0 e 1 (ex.: 0.534…, que gera infinitas possibilidades).
//palavras.length conta para a gente o número total de palavras no array palavras 
// (se não fosse o comando .length, teríamos que definir manualmente o número de elementos da lista para sortear).
//Math.random() * palavras.length gera um número aleatório entre 0 e o tamanho do array, e o
//Math.floor arredonda para baixo para pegar um índice inteiro (ex.: 2.9 → 2).
//Aí, indiceAleatorio vai ser o índice inteiro que o Math.floor vai gerar 
// (em letras minúsculas por causa do toLowerCase()).

// Se ainda não escolheu palavra, mostra "Carregando..."
if (!palavraSorteada) {
  return <div>Carregando...</div>;
}

// .split('') transforma a palavra em um array de letras, ou seja,
// "javascript" vira ["j", "a", "v", "a", "s", "c", "r", "i", "p", "t"]
const letras = palavraSorteada.split(''); 

// Toda vez que o jogador tenta uma letra, essa função é chamada
function tentarLetra(letra) {
  // letra = letra.toLowerCase(); - // Não precisa disso porque ja tem esse comando na função handleClick

  // Se a letra esta inclusa nas letrasTentadas ou se o número de erros já atingiu o máximo (5), não faz nada
  if (letrasTentadas.includes(letra) || erros >= maxErros) return;

  //vai construindo um array com todas as letras que o jogador tentou
  setLetrasTentadas(prev => [...prev, letra]);

  // Se a letra não está inclusa na palavra sorteada,
  // aumenta o número de erros em 1
  if (!palavraSorteada.includes(letra)) {
    setErros(prev => prev + 1);
  }
}

// funçãao que pega o evento de clique no teclado
// e chama a função tentarLetra com a letra clicada
// event.target.textContent pega o texto do botão clicado
// e toLowerCase() transforma em minúscula para comparar com a palavra sorteada
// (e acho que pode ser importante porque as letras na palavra sorteada estão em minúsculas).
function handleClick(event) {
  const letra = event.target.textContent.toLowerCase();
  tentarLetra(letra);
}

// se o botao esta incluso nas letrasTentadas,
// retorna um estilo que deixa o botão meio transparente e desabilita o clique
// (opacity: 0.5 deixa ele mais claro, pointerEvents: 'none' impede de clicar)
function estiloBotao(letra) {
  return letrasTentadas.includes(letra) ? { opacity: 0.5, pointerEvents: 'none' } : {};
}

// .map() percorre o array de letras e retorna um novo array com os elementos modificados
// Se a letra já foi tentada ou é um espaço, mostra a letra; caso contrário, mostra "_"
function renderizarPalavra() {
  return letras.map((letra, i) => (
    <div key={i} className="letra-caixa">
      {letrasTentadas.includes(letra) || letra === ' ' ? letra : '_'}
    </div>
  ));
}

// função que renderiza as imagens do mascote ou dos erros (partes do corpo do mascote)
// Se não houve erros, mostra a imagem do mascote,
// caso contrário, mostra as imagens de erro até o número de erros atuais
// (erros é o número de erros que o jogador cometeu, começando em 0).
function renderizarImagensErros() {
  if (erros === 0) {
    return <img src={mascote} alt="Mascote do Jogo da Forca" className='imgsrc' />;
  }
  return imagensErros.slice(0, erros).map((imgSrc, i) => (
    <img key={i} src={imgSrc} alt={`Erro ${i + 1}`} className='imgsrc erro-img' />
  ));
}

return (
  <div id="container">
    <h1>Jogo da Forca</h1>
    <p>Bem-vindo ao jogo da forca! Tente adivinhar a palavra secreta.</p>

    <div id="mascote-container">
      {renderizarImagensErros()} {/* Mostra as imagens do mascote/erros */}
    </div>

    <div id="palavra">
      {renderizarPalavra()} {/* Mostra a palavra com letras acertadas ou "_" */}
    </div>

    {/* 
      Aqui verificamos se o jogador perdeu, ganhou ou se o jogo continua.
      perdeu → true se o número de erros for maior ou igual a maxErros.
      venceu → true se todas as letras da palavra já foram tentadas (ou for espaço).
      Se perdeu, mostra mensagem de derrota com a palavra correta.
      Se venceu, mostra mensagem de vitória.
      Se nenhum dos dois, mostra nada (jogo continua).
    */}
    {(() => {
      const perdeu = erros >= maxErros; // verifica se estourou o limite de erros
      const venceu = letras.every(letra => letrasTentadas.includes(letra) || letra === ' '); // verifica se todas as letras foram descobertas

      if (perdeu) {
        return (
          <div className="mensagem mensagem-derrota">
            Você perdeu! A palavra era: <strong>{palavraSorteada}</strong>
          </div>
        );
      }

      if (venceu) {
        return (
          <div className="mensagem mensagem-vitoria">
            Parabéns! Você ganhou!
          </div>
        );
      }

      return false; // jogo continua
    })()}

    <div id="teclado" onClick={handleClick}>
      <div className="button" style={estiloBotao('a')}>A</div>
      <div className="button" style={estiloBotao('b')}>B</div>
      <div className="button" style={estiloBotao('c')}>C</div>
      <div className="button" style={estiloBotao('d')}>D</div>
      <div className="button" style={estiloBotao('e')}>E</div>
      <div className="button" style={estiloBotao('f')}>F</div>
      <div className="button" style={estiloBotao('g')}>G</div>
      <div className="button" style={estiloBotao('h')}>H</div>
      <div className="button" style={estiloBotao('i')}>I</div>
      <div className="button" style={estiloBotao('j')}>J</div>
      <div className="button" style={estiloBotao('k')}>K</div>
      <div className="button" style={estiloBotao('l')}>L</div>
      <div className="button" style={estiloBotao('m')}>M</div>
      <div className="button" style={estiloBotao('n')}>N</div>
      <div className="button" style={estiloBotao('o')}>O</div>
      <div className="button" style={estiloBotao('p')}>P</div>
      <div className="button" style={estiloBotao('q')}>Q</div>
      <div className="button" style={estiloBotao('r')}>R</div>
      <div className="button" style={estiloBotao('s')}>S</div>
      <div className="button" style={estiloBotao('t')}>T</div>
      <div className="button" style={estiloBotao('u')}>U</div>
      <div className="button" style={estiloBotao('v')}>V</div>
      <div className="button" style={estiloBotao('w')}>W</div>
      <div className="button" style={estiloBotao('x')}>X</div>
      <div className="button" style={estiloBotao('y')}>Y</div>
      <div className="button" style={estiloBotao('z')}>Z</div>
    </div>
  </div>
);
}
