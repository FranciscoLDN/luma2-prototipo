# Luma 2 — Protótipo: Praia das Conchas / Farol 🦊💎

**JWJ Produções** · Protótipo jogável estilo Ori, em projeto **novo e separado** do jogo atual
(`jogo-plataforma/` não foi alterado — só as artes foram copiadas dele).

## O que é

Uma **região contínua e conectada** (6.000 × 1.200 px, câmera seguindo a Luma), sem fases
separadas, para provar o loop de metroidvania:

1. **Explorar uma região viva em 3 biomas contínuos** — **Praia das Conchas** (palmeiras, maré com espuma, rochas) → **Pântano das Lanternas** (mangues, vitórias-régias, juncos, vaga-lumes, sapo Bento, cobra e abelha) → **Rochedos do Farol** (paredões, cristais âmbar, aranha) — andando livre para frente e para trás, **escalando** a rocha da praia, o mangue gigante e o paredão do farol (↑ ↓ / analógico / botões ▲▼ no celular; PULAR solta da parede) até mirantes com conchas, conversando com a
   **Tita** (NPC amiga), coletando **conchas**, enfrentando caranguejos, tartaruga e gaivota,
   desviando de **espinhos e água** (respawn no checkpoint).
2. Ver o **caminho alto bloqueado**: as plataformas altas ficam visíveis o tempo todo, mas o
   pulo simples não alcança.
3. Chegar ao **mini-chefe Capitão Tubarão** no fundo direito: a **arena fecha** com cristais,
   ele ataca em padrões (avanço, pulo esmagador e jatos de água), tem **barra de vida** e só
   fica **vulnerável quando cansa** — aí sim o soco conta. Balanceamento após teste do
   Francisco: Luma com **8 corações** (checkpoint e entrada da arena restauram a vida),
   chefe com **4 de vida**, cansaço de **4,5s** aceitando **2 socos por janela** (duas
   janelas vencem), soco com alcance maior e ataques com aviso um pouco mais longo.
4. Ao derrotar, tela de **PODER NOVO: PULO DUPLO** 🪽.
5. Com o pulo duplo, subir pela rocha da arena e atravessar o **caminho alto** de volta,
   pegar o **Cristal da Maré** 💎 e puxar a **alavanca que abre a ponte-atalho por dentro**
   (ela só abre pelo lado do caminho alto).
6. Descer pela ponte, **retornar ao início** e ver a **tela de conclusão** (conchas + tempo).

Tem ainda: **mapa** (região, posição, chefe, cristal, atalho), **save local** (poder, chefe,
cristal, atalho, conchas, checkpoint e posição), **pausa navegável**, **tela cheia**,
**música e sons sintetizados** (começam no primeiro toque/clique) e **PWA**
(manifest + service worker com cache das artes).

## Controles

| Ação | Teclado | Celular | Controle (gamepad) |
|---|---|---|---|
| Mover | ← → ou A/D | botões ◀ ▶ (canto esquerdo) | analógico / direcional |
| Escalar rocha/mangue/paredão | ↑ ↓ ou W/S perto da parede | botões ▲ ▼ (aparecem perto da parede) | analógico ↑↓ / direcional |
| Pular / pulo duplo | ESPAÇO, W, ↑ ou Z | botão **PULAR** | A / ✕ |
| Soco | J, X ou K | botão **SOCO** | X / □ |
| Falar / usar alavanca | E, F ou Enter | botão **FALAR/USAR** (aparece perto) | Y / △ |
| Mapa | M | botão 🗺 | Select / Share |
| Pausa | P ou Esc | botão ⏸ | Start (B volta) |
| Tela cheia | T | botão ⛶ | — |
| Menu (pausa/título) | ↑↓ + Enter | toque no item | direcional + A |

Botões do celular ficam grandes nos cantos, sem cobrir o centro da tela.
Recomeçar do zero: menu de pausa → “Recomeçar do zero” (ou “Novo jogo” na tela inicial).

## Arquivos

- `index.html` — o jogo inteiro (canvas, mundo, chefe, mapa, save, áudio)
- `manifest.webmanifest` + `sw.js` — PWA instalável com cache offline
- Artes copiadas do jogo atual: `bg-1.webp` (praia), `bg-6.webp` (pântano), `bg-9.webp` (rochedos), `finale-3.webp`, `luma25-0..3.webp`,
  `luma-run-0..3.webp`, `luma-punch-0..1.webp`, `boss-shark.webp`, `enemy-crab/turtle/seagull.webp`,
  `friend-turtle/frog/firefly.webp` e os ícones (`icon-*.png`, `apple-touch-icon.png`)
- `screenshots/` — capturas dos testes (não precisam ir para o repositório)

## Como publicar (repo NOVO — ainda NÃO publicado)

Nome sugerido do repositório: **`luma2-prototipo`** (não usar o repo do jogo atual).

1. No GitHub, criar repositório novo chamado `luma2-prototipo` (público, sem README inicial).
2. No **GitHub Desktop**: *File → Clone repository* → escolher `luma2-prototipo` → clonar.
3. Copiar **o conteúdo** desta pasta para dentro da pasta clonada (arquivos na raiz:
   `index.html`, `manifest.webmanifest`, `sw.js`, artes e ícones; a pasta `screenshots/`
   pode ficar de fora).
4. No GitHub Desktop: escrever o resumo do commit (sugestão abaixo) → **Commit to main** →
   **Push origin**.
5. Na **Vercel**: *Add New → Project* → importar o repositório `luma2-prototipo` →
   framework “Other”, sem comando de build → **Deploy**. O link gerado é o do protótipo
   (conferir se abre a tela “LUMA 2 — Protótipo” antes de compartilhar).

Commit sugerido:

```
Luma 2 prototipo: regiao continua Praia das Conchas, chefe Capitao Tubarao, pulo duplo, caminho alto, cristal e atalho
```

## Testes feitos

Chromium headless (paisagem 1280×720 e retrato 390×844), simulando teclado e toque:
início → diálogo com a Tita → caminho alto bloqueado com pulo simples → atravessar a praia
até a arena → padrões de ataque do chefe → derrotar com socos no cansaço → tela de poder
novo → pulo duplo alcançando o caminho alto → cristal → alavanca/ponte-atalho → retorno ao
início e conclusão → mapa → pausa navegável → save local → continuar no retrato e pular pelo
botão de toque. **Zero erros de console/exceção.** Capturas em `screenshots/`.
(A luta foi encurtada com um gancho de teste invisível que força o estado “cansado”;
os socos, o dano e todo o resto foram jogados de verdade. Controle físico não foi testado —
o suporte a gamepad está implementado, mas precisa de validação no aparelho.)
