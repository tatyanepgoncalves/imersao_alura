
document.addEventListener('DOMContentLoaded', () => {
    // Referências de elementos
    const filmesContainer = document.getElementById('filmes-container');
    const seriesContainer = document.getElementById('series-container');
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');

    // 1. Lógica de Menu Mobile
    mobileMenuButton.addEventListener('click', () => {
        const isExpanded = mobileMenuButton.getAttribute('aria-expanded') === 'true' || false;
        mobileMenuButton.setAttribute('aria-expanded', !isExpanded);
        mobileMenu.classList.toggle('open');
    });
    
    // Função Assíncrona para buscar os dados
    const fetchData = async () => {
        try {
            // Usando fetch para a requisição
            const response = await fetch('./src/scripts/data.json'); 
            
            // Tratamento de erro HTTP
            if (!response.ok) {
                throw new Error(`Erro HTTP! Status: ${response.status}`);
            }
            
            // Aguardando a conversão da resposta para JSON
            const data = await response.json();
            
            // Renderiza o conteúdo após o sucesso
            renderContent(data);
            
        } catch (error) {
            console.error("Erro ao carregar os dados:", error);
            filmesContainer.innerHTML = '<p style="color: #f87171;">Não foi possível carregar os dados dos filmes. Verifique o arquivo data.json.</p>';
            seriesContainer.innerHTML = '';
        }
    };
    
    // 3. Função para renderizar o conteúdo dinamicamente
    const renderContent = (data) => {
        // Filtra os dados
        const filmes = data.filter(item => item.type === 'Filme');
        const series = data.filter(item => item.type === 'Série');
        
        // Renderiza Filmes
        filmesContainer.innerHTML = ''; // Limpa o "Carregando..."
        filmes.forEach(filme => {
            const article = document.createElement('article');
            article.classList.add('movie-card');
            article.setAttribute('aria-labelledby', `filme-${filme.id}-title`);

            // Cria o HTML interno do card do filme
            article.innerHTML = `
                <img src="${filme.image}" alt="Capa do filme ${filme.title}">
                <div class="movie-card-body">
                    <h3 id="filme-${filme.id}-title">${filme.title}</h3>
                    <p>${filme.genre} | ${filme.details}</p>
                    <a href="${filme.streaming_link}" target="_blank">Ver Detalhes &rarr;</a>
                </div>
            `;
            filmesContainer.appendChild(article);
        });

        // Renderiza Séries
        seriesContainer.innerHTML = ''; // Limpa o "Carregando..."
        // Ajusta o grid para 4 colunas em desktop (definido no CSS)
        seriesContainer.style.gridTemplateColumns = 'repeat(auto-fit, minmax(200px, 1fr))'; 
        series.forEach(serie => {
            const article = document.createElement('article');
            article.classList.add('series-card');
            
            // Calcula a cor de fundo do tag para acessibilidade
            const tagStyle = `background-color: ${serie.tag_color}30; color: ${serie.tag_color}; border: 1px solid ${serie.tag_color};`;

            // Cria o HTML interno do card da série
            article.innerHTML = `
                <h3 id="serie-${serie.id}-title">${serie.title}</h3>
                <p>${serie.details}</p>
                <span class="series-tag" style="${tagStyle}">${serie.genre}</span>
            `;
            seriesContainer.appendChild(article);
        });
    };
    
    // Inicia o carregamento dos dados
    fetchData();
});