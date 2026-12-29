# RUSE

![Capa do RUSE](capa.jpg)

Jogo de cartas de blefe para 2 a 6 pessoas, feito para jogar com os amigos direto no navegador do celular. Cada um recebe duas cartas, todo mundo pode mentir sobre quem é, e vence quem sobrar por último.

**Jogar agora: https://danielmgallina-prog.github.io/ruse/**

É uma versão de fã inspirada no jogo de cartas Coup, sem ligação com os criadores ou a editora do jogo original.

## O que tem

- **Duas edições** com as mesmas regras e personagens diferentes:

  | Corte | Crente | O que faz |
  |---|---|---|
  | Duque | Tesoureiro | Pega 3 moedas e bloqueia a ajuda externa |
  | Assassino | Diácono | Paga 3 e faz alguém perder uma carta |
  | Capitão | Líder de Jovens | Pega 2 moedas de alguém e bloqueia a extorsão |
  | Embaixador | Missionária | Troca cartas com o baralho e bloqueia a extorsão |
  | Condessa | Intercessora | Bloqueia o assassinato |

- **Cartas extras:** além das cinco clássicas, a mesa pode trocar a vaga do Duque por Burocrata, Burguês ou Especulador, e a vaga do Embaixador por Inquisidor, Bufão, Benfeitor ou Socialista. Há presets prontos (Clássico, Reforma, Promos, Fartura, Raras e Sorteio), e cada carta tem sua versão na edição Crente.
- **Quatro idiomas:** português, inglês, espanhol e francês. Cada celular escolhe o seu na engrenagem, mesmo na mesma mesa.
- **Dois jeitos de jogar:** vários celulares ou um celular só passando de mão em mão.
- Regras completas dentro do jogo (botão "?"), diário da partida, música de fundo e efeitos sonoros com volume ajustável.
- Recarregar a página não derruba ninguém: a partida continua de onde parou.

## Como jogar

**Vários celulares**

1. Um jogador abre o link, toca em "Vários celulares" e depois em "Criar mesa".
2. Ele passa o código de 4 letras, ou o link do botão "Copiar link", para os outros.
3. Cada um escreve o nome e entra. Quando todos estiverem na lista, é só começar.

Não precisa de conta nem de estar no mesmo Wi-Fi. O aparelho de quem criou a mesa precisa ficar com o jogo aberto até o fim da partida.

**Um celular**

Toque em "Um celular", coloque os nomes e comece. O aparelho passa de mão em mão e as cartas de cada um ficam escondidas até a pessoa pedir para ver.

**Instalar como app**

O jogo pode ser instalado direto do link, sem loja. Depois de instalado, abre em tela cheia e o modo de um celular funciona sem internet.

- iPhone: abra o link no Safari, toque em Compartilhar e em "Adicionar à Tela de Início".
- Android: no Chrome, abra a engrenagem do jogo e toque em "Instalar app" (ou use o menu dos três pontinhos, "Instalar app").

## Jogar no Wi-Fi de casa, sem internet

Com o Node instalado, rode nesta pasta:

```
node servidor.js
```

Depois abra no celular o endereço que aparecer no terminal. A porta padrão é a 8080; para trocar, use `PORT=3000 node servidor.js`.

## Arquivos

| Arquivo | Para que serve |
|---|---|
| `index.html` | O jogo inteiro: regras, telas, sons e traduções |
| `img/` | Retratos dos personagens das duas edições |
| `musica.mp3` | Música de fundo |
| `peerjs.min.js` | Biblioteca PeerJS (licença MIT), que liga os celulares entre si |
| `servidor.js` | Servidor opcional para jogar na rede local |
| `manifest.webmanifest`, `sw.js` | Tornam o jogo instalável e guardam os arquivos para abrir sem internet |
| `capa.jpg`, `favicon.*`, `icone-*.png` | Capa do link e ícones |

O jogo não tem etapa de compilação nem dependências para instalar: é uma página só, servida pelo GitHub Pages.

## Como funciona por dentro

- As regras ficam num motor separado da interface, que recebe o estado da partida e uma jogada e devolve o estado seguinte.
- Em vários celulares, a ligação é direta entre os aparelhos (PeerJS). O aparelho de quem criou a mesa guarda o estado e repassa para os outros.
- A cada momento só um jogador escreve o estado da partida (quem está na vez, quem bloqueou ou quem está perdendo uma carta). Os demais enviam apenas a própria reação.

## Créditos

- Ilustrações dos personagens geradas com o ChatGPT.
- Música de fundo gerada com o Suno.
- Regras baseadas no jogo de cartas Coup.
