# 🎬 Cinemateca Digital: Base de Conhecimento Audiovisual

Projeto desenvolvido durante a Imersão da **Alura** em parceria com a **Google** e a **FIAP**. Com objetivo de ensinar desenvolvedores a utilizarem a IA de maneira correta para programar.

## ✨ Destaques do Projeto

- **Acessibilidade e SEO**: Uso rigoroso de elementos HTML semânticos  (``<header>``, ``<main>``, ``<section>``, ``<article>``) e atributos ARIA, que melhoram a indexação e a experiência para usuários de leitores de tela.
- **Carregamento Dinâmico (``async/await`` e ``fetch``)**: O conteúdo é carregado de forma assíncrona, garantindo que a interface do usuário seja exibida rapidamente enquanto os dados são buscados do ``data.json``.
- **CSS Puro**: Estilização completamente customizada sem o uso de frameworks CSS, garantindo um código limpo, controle total sobre o design e otimização do carregamento.
- **Links de Streaming**: Integração de links diretos para plataformas de streaming (presente no ``data.json``), tornando a base do conhecimento funcional.
- **Design Responsivo**: Layout adaptável para telas móveis, tablets e desktops (através de CSS puro e media queries).


## 🚀 Tecnologias Utilizadas

O projeto foi intencionalmente construído com um stack minimalista para focar nos fundamentos de acessibilidade e performance:

| Tecnologia        | Descrição                                                                                                                                     |
|-------------------|-----------------------------------------------------------------------------------------------------------------------------------------------|
| HTML 5            | Estrutura semântica (``<header>``, ``<main>``, ``<section>``, ``<article>``) para SEO e acessibilidade.                                       |
| CSS Puro          | Estilização completamente customizada, sem frameworks (como Tailwind), garantindo controle total sobre o design e otimização do carregamento. |
| JavaScript (ES6+) | Utiliza async/await e fetch para carregamento assíncrono e dinâmico dos dados a partir de um arquivo JSON.                                    |
| Gemini            | Colaborador essencial no planejamento e implementação das features.                                                                           |
| JSON              | Armazenamento e gerenciamento da base de dados de conteúdo (data.json).                                                                       |


## 📂 Estrutura de Arquivos

````bash
.
├── src
│   ├── images
│   │     ├── central_do_brasil.jpeg
│   │     ├── maos_talentosas.jpeg
│   │     ├── menu.svg
│   │     ├── search.svg
│   │     └── truque_de_mestre.jpeg
│   ├── scripts
│   │     ├── data.json           # A base de dados com filmes, séries e links de streaming
│   │     └── index.js            # Script de JS
│   └── styles
│         ├── partials  
│         │       ├── content.css  
│         │       ├── filmes.css  
│         │       ├── footer.css  
│         │       ├── header.css  
│         │       ├── hero.css  
│         │       ├── reset.css  
│         │       ├── responsivo.css  
│         │       ├── series.css  
│         │       ├── sobre.css  
│         │       └── variables.css  
│         └── style.css # Estilização 
├── index.html          # O corpo principal da aplicação 
└── README.md           # Este arquivo
````

## 🛠 Como Rodar o Projeto

Como este projeto utiliza o método ``fetch`` para carregar o arquivo ``data.json``, ele **precisa ser servido por um servidor web** local ou remoto. Não funcionará corretamente se for aberto diretamente no navegador via ``file://``.

### Opção 1: Servidor Local Simples (Recomendado)

Você pode usar o Node.js para rodar um servidor HTTP simples na pasta do projeto:

1. **Instale o Node.js** (se ainda não tiver).

2. **Abra o terminal** na pasta raiz do projeto.

3. **Execute o comando**:

```cmd
  npx serve .
```

4. Abra seu navegador em ``http://localhost:3000`` (ou a porta indicada).

### Opção 2: Abrir no seu ambiente de desenvolvimento

Se você estiver utilizando um ambiente como o VS Code, basta usar a extensão **Live Server** para abrir o ``index.html``.

## ⚙️ Mantendo a Base de Dados (data.json)

O arquivo ``data.json`` é o coração da sua base de conhecimento. Ele contém todos os detalhes necessários para renderizar cada item.

### Propriedades Essenciais

| Chave          | Tipo   | Descrição                                                           |
|----------------|--------|---------------------------------------------------------------------|
| type           | String | Indica se é "Filme" ou "Série".                                     |
| id             | Number | Identificador único.                                                |
| title          | String | Título do conteúdo.                                                 |
| genre          | String | Gênero(s) do conteúdo.                                              |
| details        | String | Duração (Filme) ou Temporadas/Episódios (Série).                    |
| image          | String | Caminho da imagem de capa (apenas para Filmes).                     |
| tag_color      | String | Cor hexadecimal para o estilo da tag.                               |
| streaming_link | String | URL completa para a página de visualização no serviço de streaming. |

Exemplo de adição de um novo item:

```bash
{
    "type": "Filme",
    "id": 15,
    "title": "Novo Título Épico",
    "genre": "Aventura, Fantasia",
    "details": "130 min",
    "image": "[https://placehold.co/600x400/000000/ffffff?text=Novo](https://placehold.co/600x400/000000/ffffff?text=Novo)",
    "tag_color": "#00aaff",
    "streaming_link": "[https://netflix.com/novotitulo](https://netflix.com/novotitulo)"
}
```

## Autor

| **Tatyane Gonçalves** | [GitHub](https://github.com/tatyanepgoncalves) | [LinkedIn](https://linkedin.com/in/tatyanepgoncalve) |
| **Gemini** | [Gemini](https://gemini.google.com) |
