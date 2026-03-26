## Busca Livros
Este é um projeto de uma interface web simples e elegante para buscar e visualizar uma coleção de livros. A aplicação é totalmente client-side (executada no navegador), utilizando um arquivo data.json como banco de dados local para exibir informações como capa, título, autor, descrição e tags.

<img width="1903" height="993" alt="busca_Livros" src="https://github.com/user-attachments/assets/53be59fc-578a-4cfe-83c9-1286c82fe1e5" />


**✨ Funcionalidades**

Carregamento Dinâmico: Os livros são carregados de forma assíncrona a partir do arquivo data.json ao abrir a página.

Busca em Tempo Real: Filtra os livros instantaneamente conforme o usuário digita no campo de busca, sem a necessidade de clicar em um botão ou recarregar a página.

Critérios de Busca Abrangentes: A busca funciona por título, autor, descrição e tags do livro, tornando a filtragem poderosa e flexível.

Interface Responsiva: O layout foi construído com CSS Flexbox e Media Queries para se adaptar a diferentes tamanhos de tela, de desktops a dispositivos móveis.

Cards Interativos: Os livros são exibidos em formato de cards com um design moderno, incluindo a capa, informações relevantes e um link para "Saber mais".


**🚀 Tecnologias Utilizadas**

HTML5: Para a estrutura semântica da página.

CSS3: Para a estilização completa, incluindo o uso de variáveis CSS, Flexbox e um design responsivo.

JavaScript (ES6+): Para a interatividade, manipulação do DOM, e a lógica de busca e renderização dos livros.

Fetch API: Utilizada para carregar os dados do arquivo data.json de forma assíncrona.



**⚙️ Como Executar o Projeto**

Devido às políticas de segurança dos navegadores modernos (CORS), que bloqueiam requisições fetch a arquivos locais (protocolo file:///), este projeto precisa ser executado a partir de um servidor local.

A maneira mais fácil de fazer isso é usando a extensão Live Server no Visual Studio Code.

**Pré-requisitos:**

Ter um editor de código como o VS Code.

Ter um navegador web moderno (Chrome, Firefox, etc.).


**Passo a Passo:**

Clone ou baixe este repositório para o seu computador.

Abra a pasta do projeto no VS Code.

Instale a extensão Live Server (procure por Live Server na aba de Extensões).

Clique com o botão direito no arquivo index.html.

Selecione a opção "Open with Live Server".

Pronto! O projeto será aberto em seu navegador padrão em um endereço como http://127.0.0.1:5500, e tudo funcionará como esperado.


**📂 Estrutura do Projeto**

plaintext

 Show full code block 
 
/

├── img/                  # Pasta com todas as imagens das capas dos livros

├── data.json             # Arquivo com os dados (banco de dados) dos livros

├── index.html            # Arquivo principal da estrutura HTML

├── script.js             # Lógica de busca, fetch e renderização dos cards

└── style.css             # Arquivo de estilização
