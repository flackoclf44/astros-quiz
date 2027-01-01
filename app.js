const QUESTIONS = [
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do processo em que a água passa do estado líquido para o gasoso?",
    "options": [
      "Evaporação",
      "Condensação",
      "Solidificação",
      "Fusão"
    ],
    "answer": 0,
    "explanation": "Na evaporação, a água líquida se transforma em vapor."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países tem formato aproximado de uma bota?",
    "options": [
      "Chile",
      "Itália",
      "Grécia",
      "Portugal"
    ],
    "answer": 1,
    "explanation": "O território italiano é frequentemente comparado ao formato de uma bota."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o maior órgão do corpo humano?",
    "options": [
      "Coração",
      "Fígado",
      "Pele",
      "Pulmão"
    ],
    "answer": 2,
    "explanation": "A pele é o maior órgão do corpo humano."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em qual esporte se usa uma raquete e uma peteca?",
    "options": [
      "Tênis",
      "Badminton",
      "Squash",
      "Tênis de mesa"
    ],
    "answer": 1,
    "explanation": "O badminton é jogado com raquetes e uma peteca."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o coletivo de lobos?",
    "options": [
      "Alcateia",
      "Manada",
      "Cardume",
      "Matilha"
    ],
    "answer": 0,
    "explanation": "Alcateia é o coletivo tradicionalmente usado para lobos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a moeda oficial do Japão?",
    "options": [
      "Won",
      "Yuan",
      "Iene",
      "Rúpia"
    ],
    "answer": 2,
    "explanation": "A moeda japonesa é o iene."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes materiais é atraído por um ímã comum?",
    "options": [
      "Madeira",
      "Plástico",
      "Ferro",
      "Vidro"
    ],
    "answer": 2,
    "explanation": "O ferro é um material ferromagnético."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da linha imaginária que divide a Terra em hemisférios Norte e Sul?",
    "options": [
      "Trópico de Câncer",
      "Meridiano de Greenwich",
      "Linha do Equador",
      "Círculo Polar Ártico"
    ],
    "answer": 2,
    "explanation": "A Linha do Equador divide a Terra em hemisférios Norte e Sul."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o idioma oficial mais falado na Argentina?",
    "options": [
      "Português",
      "Espanhol",
      "Italiano",
      "Francês"
    ],
    "answer": 1,
    "explanation": "O espanhol é a língua oficial predominante da Argentina."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes instrumentos tem teclas, cordas e martelos?",
    "options": [
      "Flauta",
      "Piano",
      "Violino",
      "Trompete"
    ],
    "answer": 1,
    "explanation": "No piano, as teclas acionam martelos que golpeiam cordas."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Quantos minutos há em duas horas e meia?",
    "options": [
      "120",
      "130",
      "150",
      "180"
    ],
    "answer": 2,
    "explanation": "Duas horas e meia correspondem a 150 minutos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da estrela mais próxima da Terra?",
    "options": [
      "Sirius",
      "Sol",
      "Próxima Centauri",
      "Vega"
    ],
    "answer": 1,
    "explanation": "O Sol é a estrela mais próxima da Terra."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o principal ingrediente do guacamole?",
    "options": [
      "Abacate",
      "Pepino",
      "Ervilha",
      "Abobrinha"
    ],
    "answer": 0,
    "explanation": "O guacamole é preparado principalmente com abacate."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual animal é conhecido por mudar de cor para se camuflar?",
    "options": [
      "Camaleão",
      "Pinguim",
      "Capivara",
      "Panda"
    ],
    "answer": 0,
    "explanation": "Camaleões podem alterar a coloração da pele por comunicação e camuflagem."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em qual continente fica o Japão?",
    "options": [
      "Europa",
      "África",
      "Ásia",
      "Oceania"
    ],
    "answer": 2,
    "explanation": "O Japão é um país insular do leste da Ásia."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome dado ao medo de lugares fechados?",
    "options": [
      "Acrofobia",
      "Aracnofobia",
      "Claustrofobia",
      "Agorafobia"
    ],
    "answer": 2,
    "explanation": "Claustrofobia é o medo de espaços fechados ou confinados."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o resultado de 9 ao quadrado?",
    "options": [
      "18",
      "27",
      "72",
      "81"
    ],
    "answer": 3,
    "explanation": "Nove ao quadrado é 9 × 9 = 81."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes alimentos é produzido pelas abelhas?",
    "options": [
      "Leite",
      "Mel",
      "Azeite",
      "Vinagre"
    ],
    "answer": 1,
    "explanation": "As abelhas produzem mel a partir do néctar das flores."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da camada de gases que envolve a Terra?",
    "options": [
      "Litosfera",
      "Atmosfera",
      "Hidrosfera",
      "Biosfera"
    ],
    "answer": 1,
    "explanation": "A atmosfera é a camada de gases que envolve o planeta."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Quem pintou a Mona Lisa?",
    "options": [
      "Michelangelo",
      "Leonardo da Vinci",
      "Van Gogh",
      "Pablo Picasso"
    ],
    "answer": 1,
    "explanation": "A Mona Lisa foi pintada por Leonardo da Vinci."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países é conhecido pelos moinhos de vento e tulipas?",
    "options": [
      "Holanda",
      "Egito",
      "México",
      "Índia"
    ],
    "answer": 0,
    "explanation": "Os Países Baixos são associados culturalmente a tulipas e moinhos de vento."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do aparelho usado para medir terremotos?",
    "options": [
      "Anemômetro",
      "Sismógrafo",
      "Barômetro",
      "Altímetro"
    ],
    "answer": 1,
    "explanation": "Sismógrafos registram os movimentos do solo causados por terremotos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital de Portugal?",
    "options": [
      "Porto",
      "Coimbra",
      "Lisboa",
      "Faro"
    ],
    "answer": 2,
    "explanation": "Lisboa é a capital portuguesa."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o animal símbolo da WWF?",
    "options": [
      "Urso-polar",
      "Panda-gigante",
      "Leão",
      "Tigre"
    ],
    "answer": 1,
    "explanation": "O panda-gigante é o símbolo mais conhecido da organização WWF."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do fenômeno em que a Lua fica entre a Terra e o Sol?",
    "options": [
      "Eclipse lunar",
      "Eclipse solar",
      "Solstício",
      "Equinócio"
    ],
    "answer": 1,
    "explanation": "No eclipse solar, a Lua passa entre a Terra e o Sol."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do estado de Pernambuco?",
    "options": [
      "Natal",
      "João Pessoa",
      "Recife",
      "Maceió"
    ],
    "answer": 2,
    "explanation": "Recife é a capital de Pernambuco."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da estrutura que permite aos peixes respirar na água?",
    "options": [
      "Pulmões",
      "Brânquias",
      "Escamas",
      "Nadadeiras"
    ],
    "answer": 1,
    "explanation": "As brânquias retiram oxigênio dissolvido na água."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes gêneros literários costuma contar histórias de mistério e investigação?",
    "options": [
      "Suspense policial",
      "Épico",
      "Lírico",
      "Autoajuda"
    ],
    "answer": 0,
    "explanation": "O suspense policial costuma girar em torno de crimes, pistas e investigação."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a fórmula química da água?",
    "options": [
      "CO2",
      "H2O",
      "O2",
      "NaCl"
    ],
    "answer": 1,
    "explanation": "Uma molécula de água é formada por dois átomos de hidrogênio e um de oxigênio."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da famosa torre inclinada localizada na Itália?",
    "options": [
      "Torre Eiffel",
      "Torre de Pisa",
      "Big Ben",
      "Torre de Belém"
    ],
    "answer": 1,
    "explanation": "A Torre de Pisa é famosa por sua inclinação."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o maior deserto quente do mundo?",
    "options": [
      "Deserto de Gobi",
      "Saara",
      "Atacama",
      "Kalahari"
    ],
    "answer": 1,
    "explanation": "O Saara é o maior deserto quente do planeta."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em qual modalidade olímpica se compete na trave de equilíbrio?",
    "options": [
      "Ginástica artística",
      "Esgrima",
      "Judô",
      "Remo"
    ],
    "answer": 0,
    "explanation": "A trave é um dos aparelhos da ginástica artística feminina."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da galáxia onde está o Sistema Solar?",
    "options": [
      "Andrômeda",
      "Via Láctea",
      "Galáxia do Cata-vento",
      "Olho Negro"
    ],
    "answer": 1,
    "explanation": "O Sistema Solar está localizado na Via Láctea."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o principal gás presente no ar da atmosfera terrestre?",
    "options": [
      "Oxigênio",
      "Nitrogênio",
      "Gás carbônico",
      "Hidrogênio"
    ],
    "answer": 1,
    "explanation": "O nitrogênio representa cerca de 78% do ar seco."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país presenteou os Estados Unidos com a Estátua da Liberdade?",
    "options": [
      "Reino Unido",
      "França",
      "Espanha",
      "Alemanha"
    ],
    "answer": 1,
    "explanation": "A França ofereceu a Estátua da Liberdade aos Estados Unidos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do Canadá?",
    "options": [
      "Toronto",
      "Vancouver",
      "Ottawa",
      "Montreal"
    ],
    "answer": 2,
    "explanation": "Ottawa é a capital do Canadá."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual parte da planta absorve água e sais minerais do solo?",
    "options": [
      "Flor",
      "Folha",
      "Raiz",
      "Fruto"
    ],
    "answer": 2,
    "explanation": "As raízes absorvem água e sais minerais e ajudam a fixar a planta."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes animais é um marsupial?",
    "options": [
      "Leão",
      "Canguru",
      "Cavalo",
      "Rinoceronte"
    ],
    "answer": 1,
    "explanation": "Cangurus são marsupiais; as fêmeas possuem bolsa onde o filhote completa o desenvolvimento."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da ciência que estuda os fósseis?",
    "options": [
      "Astronomia",
      "Paleontologia",
      "Ecologia",
      "Geologia marinha"
    ],
    "answer": 1,
    "explanation": "A paleontologia estuda os seres vivos do passado por meio de fósseis."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o ponto cardeal oposto ao oeste?",
    "options": [
      "Norte",
      "Sul",
      "Leste",
      "Noroeste"
    ],
    "answer": 2,
    "explanation": "Leste é o ponto cardeal oposto ao oeste."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em qual país fica a cidade de Marrakech?",
    "options": [
      "Marrocos",
      "Turquia",
      "Líbano",
      "Tunísia"
    ],
    "answer": 0,
    "explanation": "Marrakech é uma cidade do Marrocos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da famosa escola de magia frequentada por Harry Potter?",
    "options": [
      "Nárnia",
      "Hogwarts",
      "Ilvermorny",
      "Beauxbatons"
    ],
    "answer": 1,
    "explanation": "Harry Potter estuda na Escola de Magia e Bruxaria de Hogwarts."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual personagem da mitologia grega tinha serpentes no lugar dos cabelos?",
    "options": [
      "Afrodite",
      "Medusa",
      "Atena",
      "Ícaro"
    ],
    "answer": 1,
    "explanation": "Medusa é uma das Górgonas, representada com serpentes no cabelo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a unidade usada para medir a intensidade da corrente elétrica?",
    "options": [
      "Volt",
      "Watt",
      "Ampere",
      "Ohm"
    ],
    "answer": 2,
    "explanation": "A corrente elétrica é medida em ampères."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do processo de passagem do estado sólido diretamente para o gasoso?",
    "options": [
      "Fusão",
      "Sublimação",
      "Condensação",
      "Solidificação"
    ],
    "answer": 1,
    "explanation": "Na sublimação, uma substância passa do sólido para o gasoso sem virar líquido."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países tem como capital Reykjavik?",
    "options": [
      "Noruega",
      "Islândia",
      "Finlândia",
      "Dinamarca"
    ],
    "answer": 1,
    "explanation": "Reykjavik é a capital da Islândia."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do osso que protege o cérebro?",
    "options": [
      "Fêmur",
      "Crânio",
      "Esterno",
      "Rádio"
    ],
    "answer": 1,
    "explanation": "O crânio envolve e protege o cérebro."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da competição internacional de clubes de futebol organizada pela UEFA?",
    "options": [
      "Libertadores",
      "Champions League",
      "Copa América",
      "Eurocopa"
    ],
    "answer": 1,
    "explanation": "A UEFA Champions League é a principal competição europeia de clubes."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do cientista associado à teoria da relatividade?",
    "options": [
      "Isaac Newton",
      "Albert Einstein",
      "Galileu Galilei",
      "Nikola Tesla"
    ],
    "answer": 1,
    "explanation": "Albert Einstein desenvolveu as teorias da relatividade especial e geral."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da região do Brasil conhecida pela produção de vinho na Serra Gaúcha?",
    "options": [
      "Vale dos Vinhedos",
      "Vale do Jequitinhonha",
      "Pantanal",
      "Jalapão"
    ],
    "answer": 0,
    "explanation": "O Vale dos Vinhedos, no Rio Grande do Sul, é uma região vitivinícola conhecida."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Coreia do Sul?",
    "options": [
      "Busan",
      "Seul",
      "Tóquio",
      "Pequim"
    ],
    "answer": 1,
    "explanation": "Seul é a capital da Coreia do Sul."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do triângulo que tem os três lados iguais?",
    "options": [
      "Escaleno",
      "Isósceles",
      "Equilátero",
      "Retângulo"
    ],
    "answer": 2,
    "explanation": "Um triângulo equilátero possui três lados iguais."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes animais é famoso por construir represas?",
    "options": [
      "Lontra",
      "Castor",
      "Furão",
      "Texugo"
    ],
    "answer": 1,
    "explanation": "Castores derrubam árvores e constroem represas e tocas."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do movimento da Terra ao redor do próprio eixo?",
    "options": [
      "Translação",
      "Rotação",
      "Precessão",
      "Revolução lunar"
    ],
    "answer": 1,
    "explanation": "A rotação da Terra causa a alternância entre dia e noite."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do primeiro livro da saga 'O Senhor dos Anéis'?",
    "options": [
      "As Duas Torres",
      "O Retorno do Rei",
      "A Sociedade do Anel",
      "O Hobbit"
    ],
    "answer": 2,
    "explanation": "A Sociedade do Anel é o primeiro volume de O Senhor dos Anéis."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do maior satélite natural de Saturno?",
    "options": [
      "Europa",
      "Titã",
      "Io",
      "Fobos"
    ],
    "answer": 1,
    "explanation": "Titã é a maior lua de Saturno e tem uma atmosfera densa."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país tem a cidade de Barcelona?",
    "options": [
      "Portugal",
      "Espanha",
      "Itália",
      "França"
    ],
    "answer": 1,
    "explanation": "Barcelona fica na região da Catalunha, na Espanha."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a principal função das hemácias no sangue?",
    "options": [
      "Combater vírus",
      "Transportar oxigênio",
      "Produzir hormônios",
      "Coagular o sangue"
    ],
    "answer": 1,
    "explanation": "As hemácias transportam oxigênio por meio da hemoglobina."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do instrumento usado para observar objetos muito pequenos?",
    "options": [
      "Telescópio",
      "Microscópio",
      "Periscópio",
      "Binóculo"
    ],
    "answer": 1,
    "explanation": "O microscópio amplia estruturas pequenas demais para serem vistas a olho nu."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do estado do Ceará?",
    "options": [
      "Teresina",
      "Fortaleza",
      "São Luís",
      "Aracaju"
    ],
    "answer": 1,
    "explanation": "Fortaleza é a capital do Ceará."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do estilo arquitetônico associado a arcos ogivais e grandes vitrais?",
    "options": [
      "Gótico",
      "Barroco",
      "Neoclássico",
      "Art déco"
    ],
    "answer": 0,
    "explanation": "A arquitetura gótica é conhecida por arcos pontiagudos e vitrais."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes números é primo?",
    "options": [
      "21",
      "27",
      "29",
      "33"
    ],
    "answer": 2,
    "explanation": "29 só é divisível por 1 e por ele mesmo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do cientista que formulou as leis do movimento e da gravitação universal?",
    "options": [
      "Charles Darwin",
      "Isaac Newton",
      "Louis Pasteur",
      "Gregor Mendel"
    ],
    "answer": 1,
    "explanation": "Isaac Newton formulou as leis clássicas do movimento e a lei da gravitação universal."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do bioma brasileiro conhecido por árvores retorcidas e estação seca bem definida?",
    "options": [
      "Pampa",
      "Caatinga",
      "Cerrado",
      "Mata Atlântica"
    ],
    "answer": 2,
    "explanation": "O Cerrado tem vegetação adaptada à estação seca e árvores de troncos retorcidos."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da arte japonesa de dobrar papel?",
    "options": [
      "Ikebana",
      "Origami",
      "Haicai",
      "Bonsai"
    ],
    "answer": 1,
    "explanation": "Origami é a arte de dobrar papel para formar figuras."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países é atravessado pela Cordilheira dos Andes?",
    "options": [
      "Chile",
      "Noruega",
      "Polônia",
      "Nigéria"
    ],
    "answer": 0,
    "explanation": "A Cordilheira dos Andes percorre a porção oeste da América do Sul, incluindo o Chile."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da escala usada para medir a acidez de uma solução?",
    "options": [
      "Escala Richter",
      "Escala Celsius",
      "Escala pH",
      "Escala Beaufort"
    ],
    "answer": 2,
    "explanation": "O pH indica acidez ou alcalinidade de uma solução."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da técnica de pintura feita com pequenos pontos de cor?",
    "options": [
      "Pontilhismo",
      "Cubismo",
      "Surrealismo",
      "Futurismo"
    ],
    "answer": 0,
    "explanation": "O pontilhismo constrói imagens com pequenos pontos de cor."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da camada da Terra localizada entre a crosta e o núcleo?",
    "options": [
      "Manto",
      "Atmosfera",
      "Hidrosfera",
      "Magnetosfera"
    ],
    "answer": 0,
    "explanation": "O manto fica entre a crosta terrestre e o núcleo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do famoso detetive criado por Arthur Conan Doyle?",
    "options": [
      "Hercule Poirot",
      "Sherlock Holmes",
      "Philip Marlowe",
      "Sam Spade"
    ],
    "answer": 1,
    "explanation": "Sherlock Holmes é o detetive criado por Arthur Conan Doyle."
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "TIKTOK • 2026",
    "question": "Na retrospectiva oficial do TikTok Brasil de 2026, qual assunto ficou em primeiro lugar no ranking geral?",
    "options": [
      "Carnaval do Rio",
      "Copa do Mundo FIFA 2026",
      "GTA VI",
      "BBB 26"
    ],
    "answer": 1,
    "explanation": "A Copa do Mundo FIFA 2026 liderou o ranking geral brasileiro do TikTok.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual sobremesa com morango foi apontada pelo TikTok como tendência brasileira de 2026?",
    "options": [
      "Morango Cravejado",
      "Morango do Amor 2.0",
      "Morango Nevado",
      "Morango Vulcão"
    ],
    "answer": 0,
    "explanation": "Morango Cravejado apareceu no topo das tendências brasileiras do TikTok em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual jogador norueguês virou personagem de memes brasileiros durante a Copa de 2026?",
    "options": [
      "Martin Ødegaard",
      "Erling Haaland",
      "Alexander Sørloth",
      "Oscar Bobb"
    ],
    "answer": 1,
    "explanation": "Erling Haaland foi citado na retrospectiva do TikTok entre os memes esportivos do Brasil.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "TIKTOK • 2026",
    "question": "Qual expressão nostálgica liderou as tendências globais do TikTok em 2026?",
    "options": [
      "2016 é o novo 2006",
      "2026 é o novo 2016",
      "Anos 90 para sempre",
      "Volta para 2010"
    ],
    "answer": 1,
    "explanation": "A tendência '2026 é o novo 2016' liderou a lista global do TikTok.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual música de Jeninho e Mariana Fagundes foi apontada como a maior música nacional do TikTok Brasil em 2026?",
    "options": [
      "Peão Todo Tatuado",
      "JETSKI",
      "Faz Parte de Mim",
      "Carnívoro"
    ],
    "answer": 0,
    "explanation": "'Peão Todo Tatuado' liderou a lista de músicas nacionais do TikTok no Brasil em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "TIKTOK • 2026",
    "question": "Qual artista venceu o BBB 26, segundo a retrospectiva do TikTok?",
    "options": [
      "Babu Santana",
      "Ana Paula Renault",
      "Juliette",
      "Gil do Vigor"
    ],
    "answer": 1,
    "explanation": "A retrospectiva do TikTok cita Ana Paula Renault como vencedora do BBB 26.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "TIKTOK • 2026",
    "question": "Qual grupo sul-coreano marcou 2026 com o retorno de seus sete integrantes?",
    "options": [
      "BLACKPINK",
      "EXO",
      "BTS",
      "Stray Kids"
    ],
    "answer": 2,
    "explanation": "O retorno do BTS com os sete integrantes foi um dos destaques globais e brasileiros.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual jogo apareceu entre os temas globais em alta do TikTok em 2026?",
    "options": [
      "GTA VI",
      "The Sims 5",
      "Half-Life 3",
      "Red Dead Redemption 3"
    ],
    "answer": 0,
    "explanation": "GTA VI apareceu entre os temas globais em alta do TikTok em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual filme do universo Marvel aparece entre os destaques de TV e filmes do TikTok Brasil em 2026?",
    "options": [
      "Quarteto Fantástico",
      "Homem-Aranha: Um Novo Dia",
      "Vingadores: Guerras Secretas",
      "Deadpool & Wolverine"
    ],
    "answer": 1,
    "explanation": "Homem-Aranha: Um Novo Dia aparece no ranking brasileiro de TV e filmes do TikTok em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "TIKTOK • 2026",
    "question": "Qual série aparece entre os destaques de TV e filmes do TikTok Brasil em 2026?",
    "options": [
      "The Last of Us",
      "Stranger Things",
      "Round 6",
      "Wandinha"
    ],
    "answer": 1,
    "explanation": "Stranger Things está entre os títulos destacados na retrospectiva do TikTok Brasil.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "YOUTUBE • 2026",
    "question": "Qual anime apareceu entre os temas em alta do YouTube Brasil em 2026?",
    "options": [
      "Jujutsu Kaisen",
      "Dragon Ball Daima",
      "Bleach",
      "Spy x Family"
    ],
    "answer": 0,
    "explanation": "Jujutsu Kaisen está na lista oficial de temas em alta do YouTube Brasil em 2026.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Qual jogo foi citado pelo YouTube como um grande momento cultural de 2026?",
    "options": [
      "GTA VI",
      "FIFA Street",
      "The Sims 5",
      "Valorant 2"
    ],
    "answer": 0,
    "explanation": "O YouTube destacou o lançamento de GTA VI como um dos grandes momentos culturais de 2026.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "YOUTUBE • 2026",
    "question": "Qual música ficou em segundo lugar no Top Músicas do YouTube Brasil em 2026?",
    "options": [
      "JETSKI",
      "Dai Dai",
      "Carnívoro",
      "Peão Todo Tatuado"
    ],
    "answer": 0,
    "explanation": "JETSKI, de Pedro Sampaio, MC Meno K e Melody, ficou em segundo lugar no Top Músicas do YouTube Brasil.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Quem canta 'Dai Dai', faixa que apareceu no Top Músicas do YouTube Brasil em 2026?",
    "options": [
      "Shakira e Burna Boy",
      "Anitta e The Weeknd",
      "Karol G e Bad Bunny",
      "Rosalía e Rauw Alejandro"
    ],
    "answer": 0,
    "explanation": "A faixa 'Dai Dai' é uma colaboração de Shakira e Burna Boy.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Qual criador liderou a lista de quem mais ganhou inscritos no YouTube Brasil em 2026?",
    "options": [
      "Natan por Aí",
      "Bispo Bruno Leonardo",
      "Emilly Vick",
      "Rafa & Luiz"
    ],
    "answer": 1,
    "explanation": "Bispo Bruno Leonardo liderou a lista brasileira de criadores por crescimento de inscritos em 2026.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "YOUTUBE • 2026",
    "question": "Qual faixa liderou a lista de músicas usadas em Shorts no YouTube Brasil em 2026?",
    "options": [
      "Brasil, de M4IA",
      "NO BATIDÃO",
      "Sou Favela",
      "JETSKI"
    ],
    "answer": 0,
    "explanation": "'Brasil', de M4IA, ficou em primeiro lugar no Top Músicas em Shorts brasileiro.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Qual destas músicas ficou em segundo lugar no Top Músicas em Shorts do YouTube Brasil em 2026?",
    "options": [
      "NO BATIDÃO",
      "Pipoca",
      "Dai Dai",
      "Resenha Na Laje"
    ],
    "answer": 0,
    "explanation": "NO BATIDÃO, de ZXKAI e slxughter, ficou em segundo lugar na lista brasileira de músicas em Shorts.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Qual criadora apareceu entre os nomes de destaque no Top Músicas em Shorts do YouTube Brasil com a faixa 'Pipoca'?",
    "options": [
      "Emilly Vick",
      "Giuliana Mafra",
      "Amandinha",
      "Malu"
    ],
    "answer": 0,
    "explanation": "Emilly Vick aparece no ranking com a música 'Pipoca'.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "YOUTUBE • 2026",
    "question": "Qual grande evento esportivo foi citado pelo YouTube como um dos assuntos de maior destaque no Brasil em 2026?",
    "options": [
      "Copa do Mundo FIFA",
      "Jogos Pan-Americanos",
      "Copa América feminina",
      "Mundial de Rugby"
    ],
    "answer": 0,
    "explanation": "A Copa do Mundo FIFA aparece entre os temas em alta no YouTube Brasil em 2026.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "YOUTUBE • 2026",
    "question": "Qual campeonato nacional de futebol apareceu entre os temas em alta do YouTube Brasil em 2026?",
    "options": [
      "Campeonato Brasileiro Série A",
      "Copa do Nordeste",
      "Paulistão A2",
      "Copa Verde"
    ],
    "answer": 0,
    "explanation": "O Campeonato Brasileiro Série A integrou os temas em alta do YouTube Brasil em 2026.",
    "source": "Fonte editorial • YOUTUBE • 2026",
    "url": "https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "AGÊNCIA BRASIL • 2026",
    "question": "Segundo a retrospectiva da Agência Brasil, qual seleção venceu a Copa do Mundo masculina de 2026?",
    "options": [
      "Brasil",
      "Argentina",
      "Espanha",
      "França"
    ],
    "answer": 2,
    "explanation": "A Agência Brasil registra a Espanha como campeã mundial de 2026, diante da Argentina.",
    "source": "Fonte editorial • AGÊNCIA BRASIL • 2026",
    "url": "https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/o-brasil-e-o-mundo-em-2026-relembre-12-fatos-marcantes"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "AGÊNCIA BRASIL • 2026",
    "question": "Em quais três países foi disputada a Copa do Mundo masculina de 2026?",
    "options": [
      "Brasil, Argentina e Chile",
      "EUA, Canadá e México",
      "Espanha, Portugal e Marrocos",
      "França, Alemanha e Itália"
    ],
    "answer": 1,
    "explanation": "A edição de 2026 foi sediada por Estados Unidos, Canadá e México.",
    "source": "Fonte editorial • AGÊNCIA BRASIL • 2026",
    "url": "https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/o-brasil-e-o-mundo-em-2026-relembre-12-fatos-marcantes"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "AGÊNCIA BRASIL • 2026",
    "question": "Quantas seleções participaram da Copa do Mundo masculina de 2026?",
    "options": [
      "32",
      "40",
      "48",
      "64"
    ],
    "answer": 2,
    "explanation": "A Copa de 2026 teve 48 seleções participantes.",
    "source": "Fonte editorial • AGÊNCIA BRASIL • 2026",
    "url": "https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/o-brasil-e-o-mundo-em-2026-relembre-12-fatos-marcantes"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "AGÊNCIA BRASIL • 2026",
    "question": "Qual foi a seleção que eliminou o Brasil nas oitavas de final da Copa de 2026, segundo a Agência Brasil?",
    "options": [
      "Japão",
      "Noruega",
      "Portugal",
      "Croácia"
    ],
    "answer": 1,
    "explanation": "A retrospectiva da Agência Brasil informa que o Brasil foi eliminado pela Noruega nas oitavas.",
    "source": "Fonte editorial • AGÊNCIA BRASIL • 2026",
    "url": "https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/o-brasil-e-o-mundo-em-2026-relembre-12-fatos-marcantes"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "AGÊNCIA BRASIL • 2026",
    "question": "Qual seleção foi vice-campeã da Copa do Mundo masculina de 2026?",
    "options": [
      "Argentina",
      "Brasil",
      "Alemanha",
      "Inglaterra"
    ],
    "answer": 0,
    "explanation": "A Argentina ficou com o vice-campeonato diante da Espanha.",
    "source": "Fonte editorial • AGÊNCIA BRASIL • 2026",
    "url": "https://agenciabrasil.ebc.com.br/geral/noticia/2026-12/o-brasil-e-o-mundo-em-2026-relembre-12-fatos-marcantes"
  },
  {
    "type": "current",
    "difficulty": "Difícil",
    "category": "TIKTOK • 2026",
    "question": "Qual artista fez o show do intervalo do Super Bowl e entrou na retrospectiva global do TikTok 2026?",
    "options": [
      "Bad Bunny",
      "Drake",
      "The Weeknd",
      "Bruno Mars"
    ],
    "answer": 0,
    "explanation": "Bad Bunny foi um dos destaques globais citados pelo TikTok em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual artista voltou ao festival Coachella em 2026, segundo a retrospectiva do TikTok?",
    "options": [
      "Justin Bieber",
      "Ed Sheeran",
      "Harry Styles",
      "Shawn Mendes"
    ],
    "answer": 0,
    "explanation": "O retorno de Justin Bieber ao Coachella foi citado entre os destaques globais do ano.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Fácil",
    "category": "TIKTOK • 2026",
    "question": "Qual missão espacial foi citada pelo TikTok entre os grandes momentos globais de 2026?",
    "options": [
      "Artemis II",
      "Apollo 18",
      "Voyager 3",
      "Mars One"
    ],
    "answer": 0,
    "explanation": "A missão Artemis II sobrevoando a Lua aparece na retrospectiva global do TikTok.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual mascote animal virou assunto global no TikTok em 2026 por aparecer com uma pelúcia?",
    "options": [
      "Macaquinho Punch",
      "Gato Larry",
      "Cachorro Bobi",
      "Pinguim Pesto"
    ],
    "answer": 0,
    "explanation": "O macaquinho Punch e sua pelúcia foram citados na lista global de momentos do TikTok.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "current",
    "difficulty": "Média",
    "category": "TIKTOK • 2026",
    "question": "Qual atleta do skate artístico no gelo foi citada na retrospectiva global do TikTok por patinar ao som de 'Stateside'?",
    "options": [
      "Alysa Liu",
      "Eileen Gu",
      "Kaori Sakamoto",
      "Madison Chock"
    ],
    "answer": 0,
    "explanation": "Alysa Liu foi destacada na lista global de tendências do TikTok em 2026.",
    "source": "Fonte editorial • TIKTOK • 2026",
    "url": "https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES",
    "question": "No filme 'Procurando Nemo', que tipo de peixe é Nemo?",
    "options": [
      "Peixe-palhaço",
      "Peixe-leão",
      "Peixe-espada",
      "Baiacu"
    ],
    "answer": 0,
    "explanation": "Nemo é um peixe-palhaço, da espécie conhecida como Amphiprion ocellaris."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES",
    "question": "Qual é o nome do reino onde se passa boa parte da história de 'Frozen'?",
    "options": [
      "Arendelle",
      "Nárnia",
      "Corona",
      "Wakanda"
    ],
    "answer": 0,
    "explanation": "Arendelle é o reino fictício governado por Elsa e Anna."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES",
    "question": "Em 'Matrix', qual pílula Neo escolhe tomar?",
    "options": [
      "A azul",
      "A vermelha",
      "A verde",
      "A amarela"
    ],
    "answer": 1,
    "explanation": "Neo escolhe a pílula vermelha para descobrir a verdade sobre a Matrix."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES",
    "question": "Qual é o nome do ogro protagonista da franquia 'Shrek'?",
    "options": [
      "Burro",
      "Shrek",
      "Fiona",
      "Lord Farquaad"
    ],
    "answer": 1,
    "explanation": "Shrek é o ogro que protagoniza a franquia de animação."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES",
    "question": "Quem dirigiu o filme 'Titanic', lançado em 1997?",
    "options": [
      "Steven Spielberg",
      "James Cameron",
      "Christopher Nolan",
      "Ridley Scott"
    ],
    "answer": 1,
    "explanation": "James Cameron escreveu e dirigiu o sucesso cinematográfico Titanic."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES",
    "question": "Em 'Harry Potter', qual é o nome da coruja de Harry?",
    "options": [
      "Edwiges",
      "Fawkes",
      "Bicuço",
      "Perebas"
    ],
    "answer": 0,
    "explanation": "Edwiges é a coruja-das-neves que acompanha Harry Potter."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES",
    "question": "Qual ator interpreta Jack Sparrow em 'Piratas do Caribe'?",
    "options": [
      "Orlando Bloom",
      "Javier Bardem",
      "Johnny Depp",
      "Brad Pitt"
    ],
    "answer": 2,
    "explanation": "Johnny Depp interpreta o capitão Jack Sparrow na franquia."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES",
    "question": "No universo Marvel, qual é o nome do martelo de Thor?",
    "options": [
      "Stormbreaker",
      "Mjölnir",
      "Gungnir",
      "Excalibur"
    ],
    "answer": 1,
    "explanation": "Mjölnir é o martelo mágico associado a Thor."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES",
    "question": "Qual personagem diz 'Ao infinito e além!' em 'Toy Story'?",
    "options": [
      "Woody",
      "Sr. Cabeça de Batata",
      "Buzz Lightyear",
      "Rex"
    ],
    "answer": 2,
    "explanation": "A frase marcante é dita pelo patrulheiro espacial Buzz Lightyear."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES",
    "question": "Qual foi o primeiro longa-metragem de animação lançado pelos estúdios Disney?",
    "options": [
      "Pinóquio",
      "Fantasia",
      "Branca de Neve e os Sete Anões",
      "Dumbo"
    ],
    "answer": 2,
    "explanation": "Branca de Neve e os Sete Anões estreou em 1937 e foi o primeiro longa-metragem animado da Disney."
  }
];

const $ = (id) => document.getElementById(id);
let selectedCount = 10, round = [], position = 0;
const homeScreen = $("home-screen"), quizScreen = $("quiz-screen"), endScreen = $("end-screen");

function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function updateCount(value){selectedCount=Math.max(5,Math.min(30,Number(value)||10));$("question-count").value=selectedCount;$("count-value").textContent=selectedCount;}
function buildRound(count){
  // Mantém a proporção o mais próxima possível: 70% tradicionais e 30% atuais.
  const currentCount=Math.round(count*.3), normalCount=count-currentCount;
  const normal=shuffle(QUESTIONS.filter(q=>q.type==="normal")).slice(0,normalCount);
  const current=shuffle(QUESTIONS.filter(q=>q.type==="current")).slice(0,currentCount);
  if(normal.length<normalCount||current.length<currentCount){throw new Error("O banco ainda não tem perguntas suficientes para esta rodada.");}
  return shuffle([...normal,...current]).map(q=>({...q,options:shuffle(q.options.map((label,index)=>({label,correct:index===q.answer})))}));
}
function startRound(){
  try{round=buildRound(selectedCount);position=0;homeScreen.classList.add("hidden");endScreen.classList.add("hidden");quizScreen.classList.remove("hidden");renderQuestion();}
  catch(error){alert(error.message);}
}
function renderQuestion(){
  const q=round[position];const total=round.length;
  $("question-number").textContent="PERGUNTA "+String(position+1).padStart(2,"0");
  $("question-total").textContent="DE "+String(total).padStart(2,"0");
  $("progress-fill").style.width=((position/total)*100)+"%";
  $("difficulty-badge").textContent=q.difficulty.toUpperCase();
  $("difficulty-badge").className="difficulty-badge "+(q.difficulty==="Fácil"?"easy":q.difficulty==="Difícil"?"hard":"medium");
  $("category-label").textContent=q.category;
  $("source-label").textContent=q.type==="current"?"ATUALIDADE VERIFICADA":"";
  $("question-text").textContent=q.question;
  $("answers-grid").innerHTML="";
  q.options.forEach((option,index)=>{const button=document.createElement("div");button.className="answer-option";const letter=document.createElement("span");letter.className="answer-letter";letter.textContent="ABCD"[index];const label=document.createElement("span");label.textContent=option.label;button.append(letter,label);button.dataset.correct=String(option.correct);button.id="option-"+index;$("answers-grid").append(button);});
  $("reveal-button").classList.remove("hidden");$("answer-reveal").classList.add("hidden");
  $("correct-answer").textContent="";$("answer-explanation").textContent="";
  $("source-link").classList.add("hidden");$("source-link").removeAttribute("href");
  $("reveal-button").disabled=false;
  $("next-button").textContent=position===total-1?"FINALIZAR RODADA →":"PRÓXIMA PERGUNTA →";
}
function revealAnswer(){
  const q=round[position];const correct=q.options.findIndex(o=>o.correct);
  const option=$("option-"+correct);if(option)option.classList.add("correct");
  $("correct-answer").textContent="ABCD"[correct]+" — "+q.options[correct].label;
  $("answer-explanation").textContent=q.explanation;
  if(q.url){$("source-link").href=q.url;$("source-link").textContent="Fonte: "+q.source+" ↗";$("source-link").classList.remove("hidden");}
  $("answer-reveal").classList.remove("hidden");$("reveal-button").classList.add("hidden");
}
function nextQuestion(){if(position<round.length-1){position++;renderQuestion();}else{quizScreen.classList.add("hidden");endScreen.classList.remove("hidden");$("end-summary").textContent="Você passou por "+round.length+" perguntas. Hora de gravar a próxima rodada!";}}
$("question-count").addEventListener("input",e=>updateCount(e.target.value));
$("count-minus").addEventListener("click",()=>updateCount(selectedCount-1));
$("count-plus").addEventListener("click",()=>updateCount(selectedCount+1));
$("start-button").addEventListener("click",startRound);
$("reveal-button").addEventListener("click",revealAnswer);
$("next-button").addEventListener("click",nextQuestion);
$("home-button").addEventListener("click",()=>{quizScreen.classList.add("hidden");homeScreen.classList.remove("hidden");});
$("restart-button").addEventListener("click",startRound);
updateCount(10);
