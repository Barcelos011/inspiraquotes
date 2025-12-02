import { Quote } from '../types';

// Como a API ZenQuotes oficial retorna apenas em inglês na versão gratuita,
// utilizaremos um banco local de frases em Português para garantir o requisito do idioma.
const PORTUGUESE_QUOTES: Quote[] = [
  { q: "A única maneira de fazer um ótimo trabalho é amar o que você faz.", a: "Steve Jobs" },
  { q: "Acredite que você pode e você já está no meio do caminho.", a: "Theodore Roosevelt" },
  { q: "Seu tempo é limitado, não o desperdice vivendo a vida de outra pessoa.", a: "Steve Jobs" },
  { q: "O futuro pertence àqueles que acreditam na beleza de seus sonhos.", a: "Eleanor Roosevelt" },
  { q: "O sucesso não é final, o fracasso não é fatal: é a coragem de continuar que conta.", a: "Winston Churchill" },
  { q: "Não importa o quão devagar você vá, desde que você não pare.", a: "Confúcio" },
  { q: "Tudo o que você sempre quis está do outro lado do medo.", a: "George Addair" },
  { q: "Dificuldades preparam pessoas comuns para destinos extraordinários.", a: "C.S. Lewis" },
  { q: "Sonhe grande e ouse falhar.", a: "Norman Vaughan" },
  { q: "Sempre parece impossível até que seja feito.", a: "Nelson Mandela" },
  { q: "Não olhe para o relógio; faça o que ele faz. Continue andando.", a: "Sam Levenson" },
  { q: "Mantenha seu rosto sempre voltado para a luz do sol — e as sombras cairão atrás de você.", a: "Walt Whitman" },
  { q: "A melhor preparação para o amanhã é fazer o seu melhor hoje.", a: "H. Jackson Brown, Jr." },
  { q: "A felicidade não é algo pronto. Ela vem de suas próprias ações.", a: "Dalai Lama" },
  { q: "O que está atrás de nós e o que está à nossa frente são coisas pequenas comparadas ao que está dentro de nós.", a: "Ralph Waldo Emerson" },
  { q: "A persistência é o caminho do êxito.", a: "Charles Chaplin" },
  { q: "Só se vê bem com o coração, o essencial é invisível aos olhos.", a: "Antoine de Saint-Exupéry" },
  { q: "Imagine uma nova história para sua vida e acredite nela.", a: "Paulo Coelho" },
  { q: "O insucesso é apenas uma oportunidade para recomeçar com mais inteligência.", a: "Henry Ford" },
  { q: "Você nunca é velho demais para definir outro objetivo ou sonhar um novo sonho.", a: "C.S. Lewis" }
];

export const fetchTodayQuote = async (): Promise<Quote[]> => {
  // Simulando uma chamada de API, mas retornando dados em Português
  // Em um app real, você chamaria sua própria API traduzida ou um serviço que suporte pt-BR.
  return new Promise((resolve) => {
    setTimeout(() => {
      // Retorna uma frase fixa baseada no dia do mês para simular "Frase do Dia"
      const dayIndex = new Date().getDate() % PORTUGUESE_QUOTES.length;
      resolve([PORTUGUESE_QUOTES[dayIndex]]);
    }, 500);
  });
};

export const fetchRandomQuotes = async (): Promise<Quote[]> => {
  // Simulando fetch de dados aleatórios em Português
  return new Promise((resolve) => {
    setTimeout(() => {
      const shuffled = [...PORTUGUESE_QUOTES].sort(() => 0.5 - Math.random());
      resolve(shuffled);
    }, 800);
  });
};