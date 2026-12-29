# RUSE

Jogo de cartas de blefe para 2 a 6 pessoas, feito para jogar com os amigos direto no navegador do celular.
É uma versão de fã inspirada no jogo de cartas Coup, sem ligação com os criadores ou a editora do jogo original.

## Como jogar

- **Vários celulares:** um jogador toca em "Vários celulares", cria a mesa e passa o código de 4 letras (ou o link) para os outros. Não precisa de conta. O aparelho de quem criou a mesa precisa ficar com o jogo aberto até o fim da partida.
- **Um celular:** o aparelho passa de mão em mão e as cartas de cada um ficam escondidas.

O jogo tem duas edições com as mesmas regras e personagens diferentes: Corte e Crente. As regras completas ficam no botão "?" dentro do jogo.

## Jogar no Wi-Fi de casa, sem internet

Com Node instalado, rode `node servidor.js` nesta pasta e abra no celular o endereço que aparecer no terminal.

## Arquivos

- `index.html`: o jogo inteiro (regras, telas, sons).
- `img/`: retratos dos personagens.
- `peerjs.min.js`: biblioteca PeerJS (licença MIT), usada para ligar os celulares entre si.
- `servidor.js`: servidor opcional para a rede local.
