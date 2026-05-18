🕒 Hora do Dia
Uma aplicação web interativa e responsiva que exibe uma mensagem com o horário atual do usuário e altera dinamicamente a imagem em destaque e a cor do plano de fundo da página de acordo com o período do dia (Manhã, Tarde ou Noite).

🚀 Funcionalidades
Relógio em Tempo Real: Captura a hora atual do sistema do usuário de forma automática ao carregar a página utilizando o objeto Date() do JavaScript.

Adaptação Visual Dinâmica: O script avalia o horário e altera em tempo real o plano de fundo e a imagem exibida:

Manhã (0h às 11h): Fundo amarelado (#efe49d) e imagem manha.jpeg.

Tarde (12h às 17h): Fundo alaranjado (#e9bd6d) e imagem tarde.jpeg.

Noite (18h às 23h): Fundo azul escuro (#022849) e imagem noite.jpeg.

Manipulação de DOM: Atualiza dinamicamente o texto da mensagem e os atributos da imagem (src) diretamente no HTML.

Interface Moderna: Cartão centralizado com cantos arredondados, sombreamento suave (box-shadow) e imagem recortada em formato circular.

🛠️ Tecnologias Utilizadas
HTML5: Estruturação semântica da página.

CSS3: Estilização baseada em seletores de ID e tags, incluindo centralização automática de layouts e responsividade nas imagens (object-fit: cover).

JavaScript (Vanilla JS): Lógica condicional para controle de tempo e manipulação dinâmica dos estilos e elementos do documento.

📂 Estrutura do Projeto
Plaintext
├── modelo.html      # Estrutura principal da página (carrega a função ao iniciar)
├── estilo.css       # Estilização visual e regras de layout
├── script.js        # Lógica de verificação das horas e alteração do DOM
└── img/             # Diretório com as imagens do projeto
    ├── manha.jpeg   # Imagem representando o período da manhã
    ├── tarde.jpeg   # Imagem representando o período da tarde
    └── noite.jpeg   # Imagem representando o período da noite
🔧 Como Executar o Projeto
Baixe ou clone os arquivos do repositório em sua máquina.

Certifique-se de manter os três arquivos principais (modelo.html, estilo.css e script.js) no mesmo diretório.

Garanta que a pasta img/ possua as imagens nos formatos e nomes corretos (manha.jpeg, tarde.jpeg, noite.jpeg).

Abra o arquivo modelo.html diretamente em seu navegador web preferido.

🧑‍💻 Autor
Desenvolvido com 💻 por Juan Carlos Oliveira Cunha.