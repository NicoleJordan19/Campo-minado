# Campo Minado 95

Um projeto inspirado no clássico **Campo Minado dos anos 90**, desenvolvido com HTML, CSS e JavaScript. O jogo resgata a estética visual do Windows 95, trazendo uma experiência nostálgica e interativa diretamente no navegador.

## Sobre o projeto

O Campo Minado 95 é uma recriação do tradicional jogo de lógica em que o objetivo é revelar todas as casas seguras do tabuleiro sem clicar nas minas escondidas.

O projeto foi desenvolvido com foco na aplicação de conceitos de desenvolvimento web, manipulação do DOM, lógica de programação e estilização com CSS.

## Funcionalidades

- **Tabuleiro 9x9:** composto por 81 casas.
- **10 minas:** distribuídas aleatoriamente pelo tabuleiro.
- **Primeiro clique seguro:** o primeiro clique e suas casas vizinhas não contêm minas.
- **Sistema de bandeiras:** permite marcar as possíveis posições das minas utilizando o botão direito do mouse.
- **Revelação automática:** casas vazias revelam automaticamente suas casas vizinhas.
- **Contador de minas:** acompanha a quantidade de minas ainda não sinalizadas.
- **Cronômetro:** registra o tempo de duração da partida.
- **Sistema de vitória e derrota:** identifica o resultado da partida e apresenta uma mensagem ao jogador.
- **Reiniciar partida:** permite começar um novo jogo a qualquer momento.
- **Design responsivo:** adapta o tabuleiro a diferentes tamanhos de tela.

## Tecnologias utilizadas

| Tecnologia | Aplicação |
|---|---|
| HTML5 | Estruturação dos elementos do jogo. |
| CSS3 | Estilização, cores, bordas e responsividade. |
| JavaScript | Lógica do jogo, geração de minas, eventos e interatividade. |

## Estrutura do projeto

```text
Campo-Minado-95/
│
├── index.html
│
├── css/
│   └── style.css
│
└── js/
    └── game.js
```

## Como executar o projeto

1. Faça o download ou clone este repositório.
2. Abra a pasta do projeto.
3. Execute o arquivo `index.html` em um navegador.
4. O jogo estará pronto para ser utilizado.

Não é necessário instalar dependências ou configurar um servidor.

## Como jogar

1. Clique em qualquer casa do tabuleiro para iniciar a partida.
2. Utilize os números revelados para identificar a localização das minas.
3. Clique com o botão direito do mouse para posicionar ou remover uma bandeira.
4. Evite clicar nas casas que contêm minas.
5. Revele todas as casas seguras para vencer!

## Configurações do jogo

As configurações principais podem ser alteradas diretamente no arquivo `js/game.js`, por meio do objeto `CONFIG`:

```javascript
const CONFIG = {
    rows: 9,
    cols: 9,
    mines: 10
};
```

É possível modificar a quantidade de linhas, colunas e minas para personalizar a dificuldade do jogo.

## Conceitos aplicados

Durante o desenvolvimento, foram trabalhados conceitos importantes de programação:

- Manipulação do DOM com JavaScript.
- Criação dinâmica de elementos HTML.
- Arrays e objetos para armazenamento dos dados.
- Funções e estruturas condicionais.
- Eventos de clique e menu de contexto.
- Algoritmo de embaralhamento Fisher-Yates.
- Recursividade para revelação de casas vazias.
- Controle de tempo com `setInterval()`.
- Layout responsivo com CSS Grid e Media Queries.

## Identidade visual

A interface foi inspirada no visual clássico do Windows 95, utilizando:

- Fundo em tom verde-azulado.
- Painéis em cinza.
- Bordas com efeito tridimensional.
- Contadores com fundo preto e números vermelhos.
- Botões e elementos que remetem aos jogos clássicos dos anos 90.

---

**CAMPO MINADO 95 © 1995**

Desenvolvido com HTML, CSS e JavaScript.