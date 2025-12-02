# inspiraquotes

## 🌟 InspiraQuotes
Aplicativo de frases motivacionais desenvolvido como projeto prático de “React Native (simulado via React Web)”.
O app consome uma API pública de citações para exibir frases em português, permitir favoritar e navegar entre diferentes seções (Início, Explorar, Favoritos e Sobre).​

## 🛠 Tecnologias Utilizadas
React (estrutura semelhante a um app React Native).​

TypeScript para tipagem estática e melhor organização do código.​

Vite como bundler e ambiente de desenvolvimento rápido.​

## 📦 Bibliotecas e Módulos
lucide-react

Biblioteca de ícones usada para botões, ações (atualizar, compartilhar, remover) e elementos visuais nas telas Home, Favorites e About.​

localStorage (Web API)

Simula o armazenamento local do dispositivo para salvar e recuperar a lista de citações favoritas entre sessões.​

React Hooks (useState, useEffect)

Controlam o estado global do app (tela atual, citações carregadas, favoritos, loading) e os efeitos de consumo de API e persistência.​

CSS utility classes (estilo Tailwind)

Responsáveis pelo layout responsivo, tema escuro e pequenos efeitos visuais em todas as telas.​

Fetch API

Realiza as requisições HTTP para buscar as frases motivacionais na API pública.​

## 🌐 API Consumida
API: ZenQuotes (adaptada para o contexto do projeto).

Dados retornados: objetos no formato { q: string, a: string }, contendo o texto da frase (q) e o autor (a).

Uso no app:

“Citação do Dia” na Home.

Lista de frases na tela Explore.

Base para a lista de favoritos salva pelo usuário.​

## 🧭 Estrutura de Navegação
### 🧱 Drawer

Implementado como menu lateral global em App.tsx.

Altera o estado currentScreen para navegar entre: Home, Explore, Favorites e About.​

## 💬 Modal

Controlado pelo estado selectedQuote em App.tsx.

Abre ao selecionar uma citação (por exemplo, em Explore ou Favorites) e mostra detalhes, com ações de favoritar/remover.

Ao fechar, o selectedQuote é limpo.​

## 📱 Tabs (Bottom Tab Bar)

Barra de abas simulada na parte inferior da interface, também em App.tsx.​

Tab Home: exibe a “Citação do Dia” com opções de atualizar e compartilhar.​

Tab Explore/Favorites: permite alternar entre:

Explorar novas citações vindas da API.

Ver a lista de citações favoritedas pelo usuário.

