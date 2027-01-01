const QUESTIONS = [
[
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual instrumento é usado para observar objetos muito distantes no espaço?",
    "options": [
      "Telescópio",
      "Microscópio",
      "Periscópio",
      "Binóculo de teatro"
    ],
    "answer": 0,
    "explanation": "O telescópio coleta luz e permite observar astros distantes."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do ponto mais profundo conhecido dos oceanos?",
    "options": [
      "Fossa das Marianas",
      "Fossa de Java",
      "Mar Morto",
      "Grande Barreira de Corais"
    ],
    "answer": 0,
    "explanation": "A Fossa das Marianas, no Pacífico, abriga o Challenger Deep."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Que elemento químico tem o símbolo Au?",
    "options": [
      "Prata",
      "Ouro",
      "Alumínio",
      "Cobre"
    ],
    "answer": 1,
    "explanation": "Au vem do latim aurum, que significa ouro."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o maior planeta anão reconhecido no Sistema Solar?",
    "options": [
      "Ceres",
      "Plutão",
      "Éris",
      "Haumea"
    ],
    "answer": 1,
    "explanation": "Plutão é geralmente considerado o maior planeta anão por diâmetro, muito próximo de Éris."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em que país fica a região histórica de Machu Picchu?",
    "options": [
      "Bolívia",
      "Peru",
      "Equador",
      "Colômbia"
    ],
    "answer": 1,
    "explanation": "Machu Picchu é uma antiga cidade inca localizada nos Andes peruanos."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes animais é um anfíbio?",
    "options": [
      "Tartaruga",
      "Salamandra",
      "Lagarto",
      "Morcego"
    ],
    "answer": 1,
    "explanation": "Salamandras são anfíbios, assim como sapos e rãs."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Nova Zelândia?",
    "options": [
      "Auckland",
      "Christchurch",
      "Wellington",
      "Hamilton"
    ],
    "answer": 2,
    "explanation": "Wellington é a capital neozelandesa."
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
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Como se chama a camada externa sólida da Terra?",
    "options": [
      "Núcleo",
      "Manto",
      "Crosta",
      "Magma"
    ],
    "answer": 2,
    "explanation": "A crosta é a camada mais externa da estrutura terrestre."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual artista pintou 'A Noite Estrelada'?",
    "options": [
      "Claude Monet",
      "Vincent van Gogh",
      "Salvador Dalí",
      "Edvard Munch"
    ],
    "answer": 1,
    "explanation": "Van Gogh pintou a obra em 1889."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do processo pelo qual as plantas produzem açúcares usando luz?",
    "options": [
      "Fermentação",
      "Fotossíntese",
      "Respiração",
      "Germinação"
    ],
    "answer": 1,
    "explanation": "Na fotossíntese, a energia luminosa é usada para produzir compostos orgânicos."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país tem a cidade de Dubrovnik?",
    "options": [
      "Croácia",
      "Albânia",
      "Romênia",
      "Eslovênia"
    ],
    "answer": 0,
    "explanation": "Dubrovnik é uma cidade costeira da Croácia."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a unidade básica de informação na computação?",
    "options": [
      "Byte",
      "Bit",
      "Pixel",
      "Hertz"
    ],
    "answer": 1,
    "explanation": "Um bit pode representar um de dois valores, normalmente 0 ou 1."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da famosa ponte que liga São Francisco ao condado de Marin?",
    "options": [
      "Brooklyn Bridge",
      "Golden Gate Bridge",
      "Tower Bridge",
      "Ponte 25 de Abril"
    ],
    "answer": 1,
    "explanation": "A Golden Gate Bridge atravessa o estreito de mesmo nome na Califórnia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Que órgão do corpo humano produz a bile?",
    "options": [
      "Pâncreas",
      "Estômago",
      "Fígado",
      "Baço"
    ],
    "answer": 2,
    "explanation": "O fígado produz a bile, que auxilia na digestão de gorduras."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o idioma predominante no Irã?",
    "options": [
      "Árabe",
      "Turco",
      "Persa",
      "Urdu"
    ],
    "answer": 2,
    "explanation": "O persa, também chamado farsi, é a língua oficial do Irã."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em qual continente está localizado o deserto do Atacama?",
    "options": [
      "África",
      "América do Sul",
      "Ásia",
      "Oceania"
    ],
    "answer": 1,
    "explanation": "O Atacama fica principalmente no norte do Chile."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do fenômeno responsável pelas marés principalmente devido à atração da Lua?",
    "options": [
      "Efeito estufa",
      "Gravidade",
      "Erosão",
      "Magnetismo"
    ],
    "answer": 1,
    "explanation": "A atração gravitacional da Lua é o principal fator das marés."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países não faz fronteira com o Brasil?",
    "options": [
      "Suriname",
      "Bolívia",
      "Chile",
      "Peru"
    ],
    "answer": 2,
    "explanation": "O Chile não faz fronteira com o território brasileiro."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da escala usada para medir a acidez de uma solução?",
    "options": [
      "Escala Richter",
      "Escala Celsius",
      "Escala de pH",
      "Escala Beaufort"
    ],
    "answer": 2,
    "explanation": "O pH indica o grau de acidez ou alcalinidade de uma solução."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Quem escreveu 'Dom Casmurro'?",
    "options": [
      "José de Alencar",
      "Machado de Assis",
      "Aluísio Azevedo",
      "Lima Barreto"
    ],
    "answer": 1,
    "explanation": "Dom Casmurro é um romance de Machado de Assis, publicado em 1899."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a principal função das plaquetas no sangue?",
    "options": [
      "Transportar oxigênio",
      "Combater vírus diretamente",
      "Ajudar na coagulação",
      "Produzir hormônios"
    ],
    "answer": 2,
    "explanation": "As plaquetas participam da formação de coágulos para conter sangramentos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país é conhecido por ter a cidade de Petra, esculpida em rocha?",
    "options": [
      "Jordânia",
      "Egito",
      "Israel",
      "Líbano"
    ],
    "answer": 0,
    "explanation": "Petra é um sítio arqueológico famoso localizado na Jordânia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da galáxia vizinha da Via Láctea que deverá colidir com ela no futuro distante?",
    "options": [
      "Sombrero",
      "Andrômeda",
      "Triângulo Austral",
      "Grande Nuvem de Magalhães"
    ],
    "answer": 1,
    "explanation": "A galáxia de Andrômeda está em rota de aproximação com a Via Láctea."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o maior osso do corpo humano?",
    "options": [
      "Úmero",
      "Tíbia",
      "Fêmur",
      "Rádio"
    ],
    "answer": 2,
    "explanation": "O fêmur, na coxa, é o maior e mais resistente osso humano."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em que país nasceu o compositor Wolfgang Amadeus Mozart?",
    "options": [
      "Alemanha",
      "Áustria",
      "Suíça",
      "Itália"
    ],
    "answer": 1,
    "explanation": "Mozart nasceu em Salzburgo, então parte do Arcebispado de Salzburgo."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da linha que une pontos de mesma pressão atmosférica em um mapa meteorológico?",
    "options": [
      "Isoterma",
      "Isoieta",
      "Isóbara",
      "Isóbata"
    ],
    "answer": 2,
    "explanation": "Isóbaras conectam locais que apresentam a mesma pressão atmosférica."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes animais possui três corações?",
    "options": [
      "Tubarão",
      "Polvo",
      "Golfinho",
      "Cavalo-marinho"
    ],
    "answer": 1,
    "explanation": "Polvos têm três corações: dois bombeiam sangue às brânquias e um ao corpo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Mongólia?",
    "options": [
      "Astana",
      "Ulan Bator",
      "Tashkent",
      "Bishkek"
    ],
    "answer": 1,
    "explanation": "Ulan Bator é a capital e maior cidade da Mongólia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do movimento artístico associado a Claude Monet?",
    "options": [
      "Cubismo",
      "Impressionismo",
      "Surrealismo",
      "Barroco"
    ],
    "answer": 1,
    "explanation": "Monet foi um dos principais nomes do impressionismo."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o resultado de 15% de 200?",
    "options": [
      "15",
      "20",
      "30",
      "40"
    ],
    "answer": 2,
    "explanation": "15% de 200 equivale a 0,15 × 200 = 30."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o metal líquido à temperatura ambiente, em condições comuns?",
    "options": [
      "Mercúrio",
      "Ferro",
      "Níquel",
      "Zinco"
    ],
    "answer": 0,
    "explanation": "O mercúrio é um metal que permanece líquido em temperatura ambiente."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do estreito que separa a Europa da África entre Espanha e Marrocos?",
    "options": [
      "Bósforo",
      "Gibraltar",
      "Magalhães",
      "Bering"
    ],
    "answer": 1,
    "explanation": "O Estreito de Gibraltar liga o Atlântico ao Mediterrâneo."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a função principal dos alvéolos pulmonares?",
    "options": [
      "Produzir muco",
      "Realizar trocas gasosas",
      "Filtrar o sangue",
      "Controlar os batimentos"
    ],
    "answer": 1,
    "explanation": "Nos alvéolos ocorre a troca de oxigênio e dióxido de carbono com o sangue."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual escritor criou o detetive Hercule Poirot?",
    "options": [
      "Arthur Conan Doyle",
      "Agatha Christie",
      "Edgar Allan Poe",
      "Júlio Verne"
    ],
    "answer": 1,
    "explanation": "Hercule Poirot é um dos personagens mais conhecidos de Agatha Christie."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país tem como símbolo nacional a folha de bordo?",
    "options": [
      "Canadá",
      "Austrália",
      "Irlanda",
      "Noruega"
    ],
    "answer": 0,
    "explanation": "A folha de bordo aparece na bandeira e em vários símbolos canadenses."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a unidade de medida de frequência no Sistema Internacional?",
    "options": [
      "Newton",
      "Joule",
      "Hertz",
      "Pascal"
    ],
    "answer": 2,
    "explanation": "A frequência é medida em hertz, equivalente a ciclos por segundo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da maior lua de Saturno?",
    "options": [
      "Europa",
      "Titã",
      "Io",
      "Fobos"
    ],
    "answer": 1,
    "explanation": "Titã é a maior lua de Saturno e possui uma atmosfera densa."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes instrumentos mede a velocidade do vento?",
    "options": [
      "Pluviômetro",
      "Anemômetro",
      "Higrômetro",
      "Termômetro"
    ],
    "answer": 1,
    "explanation": "O anemômetro mede a velocidade do vento."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Em que cidade italiana fica o Coliseu?",
    "options": [
      "Veneza",
      "Florença",
      "Roma",
      "Milão"
    ],
    "answer": 2,
    "explanation": "O Coliseu é um antigo anfiteatro localizado em Roma."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da ciência que estuda os terremotos?",
    "options": [
      "Sismologia",
      "Meteorologia",
      "Oceanografia",
      "Vulcanologia"
    ],
    "answer": 0,
    "explanation": "A sismologia investiga os terremotos e a propagação das ondas sísmicas."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o principal componente do gás natural?",
    "options": [
      "Metano",
      "Propano",
      "Butano",
      "Etano"
    ],
    "answer": 0,
    "explanation": "O metano costuma ser o componente predominante do gás natural."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes países é atravessado pela linha do Equador?",
    "options": [
      "Uruguai",
      "Equador",
      "Argentina",
      "Paraguai"
    ],
    "answer": 1,
    "explanation": "O país Equador é atravessado pela linha imaginária que lhe dá nome."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do famoso navio de pesquisa de Charles Darwin?",
    "options": [
      "Endeavour",
      "Beagle",
      "Victory",
      "Discovery"
    ],
    "answer": 1,
    "explanation": "Darwin viajou a bordo do HMS Beagle durante sua expedição científica."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da África do Sul onde fica a sede do governo executivo?",
    "options": [
      "Pretória",
      "Cidade do Cabo",
      "Durban",
      "Joanesburgo"
    ],
    "answer": 0,
    "explanation": "Pretória é a capital executiva da África do Sul."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a principal matéria-prima usada na fabricação tradicional do vidro comum?",
    "options": [
      "Calcário",
      "Areia rica em sílica",
      "Carvão",
      "Argila"
    ],
    "answer": 1,
    "explanation": "A sílica da areia é o componente fundamental do vidro comum."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da dança tradicional argentina associada ao casal e ao abraço?",
    "options": [
      "Samba",
      "Tango",
      "Flamenco",
      "Merengue"
    ],
    "answer": 1,
    "explanation": "O tango surgiu na região do Rio da Prata, especialmente em Buenos Aires e Montevidéu."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual planeta possui o dia mais longo em relação ao seu período de rotação?",
    "options": [
      "Marte",
      "Vênus",
      "Júpiter",
      "Netuno"
    ],
    "answer": 1,
    "explanation": "Vênus gira muito lentamente; sua rotação dura mais que sua translação ao redor do Sol."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do pigmento que dá a cor verde às plantas?",
    "options": [
      "Hemoglobina",
      "Melanina",
      "Clorofila",
      "Queratina"
    ],
    "answer": 2,
    "explanation": "A clorofila absorve luz e participa da fotossíntese."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país abriga o monte Kilimanjaro?",
    "options": [
      "Quênia",
      "Tanzânia",
      "Uganda",
      "Etiópia"
    ],
    "answer": 1,
    "explanation": "O Kilimanjaro está localizado na Tanzânia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do tratado que encerrou oficialmente a Primeira Guerra Mundial entre a Alemanha e os Aliados?",
    "options": [
      "Tratado de Tordesilhas",
      "Tratado de Versalhes",
      "Tratado de Utrecht",
      "Tratado de Paris de 1763"
    ],
    "answer": 1,
    "explanation": "O Tratado de Versalhes foi assinado em 1919."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do Vietnã?",
    "options": [
      "Ho Chi Minh",
      "Hanói",
      "Da Nang",
      "Hue"
    ],
    "answer": 1,
    "explanation": "Hanói é a capital do Vietnã."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do processo de formação de rochas a partir do resfriamento do magma?",
    "options": [
      "Sedimentação",
      "Metamorfismo",
      "Solidificação magmática",
      "Erosão"
    ],
    "answer": 2,
    "explanation": "Rochas ígneas se formam quando magma ou lava esfria e solidifica."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o animal terrestre mais rápido em curtas distâncias?",
    "options": [
      "Leão",
      "Guepardo",
      "Antílope",
      "Avestruz"
    ],
    "answer": 1,
    "explanation": "O guepardo é conhecido por atingir as maiores velocidades entre os animais terrestres."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da famosa biblioteca da Antiguidade localizada no Egito?",
    "options": [
      "Biblioteca de Pérgamo",
      "Biblioteca de Alexandria",
      "Biblioteca de Nínive",
      "Biblioteca de Éfeso"
    ],
    "answer": 1,
    "explanation": "A Biblioteca de Alexandria foi um importante centro de conhecimento do mundo antigo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Islândia?",
    "options": [
      "Oslo",
      "Reykjavík",
      "Helsinque",
      "Tallinn"
    ],
    "answer": 1,
    "explanation": "Reykjavík é a capital islandesa."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a parte do olho responsável por controlar a quantidade de luz que entra?",
    "options": [
      "Retina",
      "Íris",
      "Córnea",
      "Cristalino"
    ],
    "answer": 1,
    "explanation": "A íris ajusta o tamanho da pupila e regula a entrada de luz."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da técnica japonesa de reparar cerâmica quebrada com laca e pó de ouro?",
    "options": [
      "Origami",
      "Ikebana",
      "Kintsugi",
      "Bonsai"
    ],
    "answer": 2,
    "explanation": "Kintsugi valoriza as marcas do reparo em vez de escondê-las."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do primeiro satélite artificial colocado em órbita da Terra?",
    "options": [
      "Explorer 1",
      "Sputnik 1",
      "Vostok 1",
      "Luna 2"
    ],
    "answer": 1,
    "explanation": "A União Soviética lançou o Sputnik 1 em 1957."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual país tem a cidade de Samarcanda?",
    "options": [
      "Uzbequistão",
      "Geórgia",
      "Armênia",
      "Azerbaijão"
    ],
    "answer": 0,
    "explanation": "Samarcanda é uma cidade histórica do Uzbequistão."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da estrutura celular que contém a maior parte do material genético das células eucarióticas?",
    "options": [
      "Ribossomo",
      "Núcleo",
      "Lisossomo",
      "Membrana"
    ],
    "answer": 1,
    "explanation": "O núcleo abriga a maior parte do DNA das células eucarióticas."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Etiópia?",
    "options": [
      "Nairóbi",
      "Adis Abeba",
      "Cartum",
      "Kampala"
    ],
    "answer": 1,
    "explanation": "Adis Abeba é a capital da Etiópia e sede da União Africana."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do instrumento musical de sopro formado por tubos de diferentes comprimentos?",
    "options": [
      "Harpa",
      "Flauta de Pã",
      "Acordeão",
      "Cítara"
    ],
    "answer": 1,
    "explanation": "A flauta de Pã reúne tubos de tamanhos variados, cada um produzindo uma nota."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a unidade usada para medir energia no Sistema Internacional?",
    "options": [
      "Watt",
      "Joule",
      "Volt",
      "Ampere"
    ],
    "answer": 1,
    "explanation": "O joule é a unidade padrão de energia no SI."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do fenômeno em que uma espécie se beneficia e a outra não é significativamente afetada?",
    "options": [
      "Parasitismo",
      "Mutualismo",
      "Comensalismo",
      "Competição"
    ],
    "answer": 2,
    "explanation": "No comensalismo, uma espécie obtém benefício sem efeito relevante sobre a outra."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do Nepal?",
    "options": [
      "Katmandu",
      "Daca",
      "Thimphu",
      "Colombo"
    ],
    "answer": 0,
    "explanation": "Katmandu é a capital do Nepal."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da corrente marítima fria que influencia o litoral oeste da América do Sul?",
    "options": [
      "Corrente do Golfo",
      "Corrente de Humboldt",
      "Corrente do Brasil",
      "Corrente de Kuroshio"
    ],
    "answer": 1,
    "explanation": "A corrente de Humboldt transporta águas frias pelo Pacífico ao longo da costa sul-americana."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do autor de 'O Pequeno Príncipe'?",
    "options": [
      "Victor Hugo",
      "Antoine de Saint-Exupéry",
      "Jules Verne",
      "Albert Camus"
    ],
    "answer": 1,
    "explanation": "O escritor e aviador francês Saint-Exupéry publicou a obra em 1943."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital da Eslováquia?",
    "options": [
      "Liubliana",
      "Bratislava",
      "Zagreb",
      "Sarajevo"
    ],
    "answer": 1,
    "explanation": "Bratislava é a capital da Eslováquia."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da escala que classifica a intensidade dos furacões no Atlântico?",
    "options": [
      "Fujita",
      "Saffir-Simpson",
      "Mercalli",
      "Beaufort"
    ],
    "answer": 1,
    "explanation": "A escala Saffir-Simpson classifica furacões em cinco categorias."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual destes animais é um mamífero que põe ovos?",
    "options": [
      "Coala",
      "Ornitorrinco",
      "Lontra",
      "Foca"
    ],
    "answer": 1,
    "explanation": "O ornitorrinco é um monotremado, grupo de mamíferos que põem ovos."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da maior ilha do mundo, desconsiderando continentes?",
    "options": [
      "Bornéu",
      "Groenlândia",
      "Madagascar",
      "Nova Guiné"
    ],
    "answer": 1,
    "explanation": "A Groenlândia é considerada a maior ilha do mundo."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da arte japonesa de dobrar papel?",
    "options": [
      "Caligrafia",
      "Origami",
      "Kendo",
      "Kabuki"
    ],
    "answer": 1,
    "explanation": "Origami é a arte tradicional de criar formas dobrando papel."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o país de origem do queijo gouda?",
    "options": [
      "França",
      "Países Baixos",
      "Suíça",
      "Dinamarca"
    ],
    "answer": 1,
    "explanation": "Gouda é um queijo tradicional associado à cidade homônima nos Países Baixos."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do fenômeno óptico que separa a luz branca em várias cores ao atravessar um prisma?",
    "options": [
      "Difração",
      "Dispersão",
      "Reflexão total",
      "Polarização"
    ],
    "answer": 1,
    "explanation": "A dispersão ocorre porque diferentes comprimentos de onda sofrem refrações diferentes."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do Senegal?",
    "options": [
      "Dacar",
      "Bamaco",
      "Conacri",
      "Lomé"
    ],
    "answer": 0,
    "explanation": "Dacar é a capital do Senegal."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome da proteína que transporta oxigênio no sangue?",
    "options": [
      "Insulina",
      "Hemoglobina",
      "Colágeno",
      "Queratina"
    ],
    "answer": 1,
    "explanation": "A hemoglobina presente nas hemácias transporta oxigênio."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do famoso relógio localizado no Palácio de Westminster, em Londres?",
    "options": [
      "Big Ben",
      "Big Clock",
      "Royal Time",
      "Westminster Bell"
    ],
    "answer": 0,
    "explanation": "Big Ben é o apelido do grande sino da torre do relógio de Westminster."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é o nome do esporte praticado sobre uma prancha em ondas do mar?",
    "options": [
      "Windsurf",
      "Surfe",
      "Wakeboard",
      "Kitesurf"
    ],
    "answer": 1,
    "explanation": "No surfe, o atleta desliza sobre as ondas usando uma prancha."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "CONHECIMENTOS GERAIS",
    "question": "Qual é a capital do Camboja?",
    "options": [
      "Vientiane",
      "Phnom Penh",
      "Yangon",
      "Hanoi"
    ],
    "answer": 1,
    "explanation": "Phnom Penh é a capital do Camboja."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do processo pelo qual o vapor de água forma gotículas líquidas?",
    "options": [
      "Sublimação",
      "Condensação",
      "Fusão",
      "Ebulição"
    ],
    "answer": 1,
    "explanation": "Na condensação, o vapor perde energia e passa ao estado líquido."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da famosa rota comercial que conectava o Oriente à Europa na Antiguidade e Idade Média?",
    "options": [
      "Rota do Âmbar",
      "Rota da Seda",
      "Rota das Especiarias do Atlântico",
      "Caminho Real"
    ],
    "answer": 1,
    "explanation": "A Rota da Seda era uma rede de caminhos comerciais entre Ásia e Europa."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do satélite natural de Marte conhecido como o maior dos dois?",
    "options": [
      "Deimos",
      "Fobos",
      "Europa",
      "Tritão"
    ],
    "answer": 1,
    "explanation": "Fobos é a maior e mais próxima das duas luas de Marte."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é a capital da Irlanda?",
    "options": [
      "Cork",
      "Dublin",
      "Galway",
      "Belfast"
    ],
    "answer": 1,
    "explanation": "Dublin é a capital da República da Irlanda."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da região do cérebro mais associada ao equilíbrio e à coordenação motora?",
    "options": [
      "Hipotálamo",
      "Cerebelo",
      "Amígdala",
      "Hipocampo"
    ],
    "answer": 1,
    "explanation": "O cerebelo participa do equilíbrio, postura e coordenação dos movimentos."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do estilo arquitetônico caracterizado por arcos ogivais e grandes vitrais?",
    "options": [
      "Românico",
      "Gótico",
      "Neoclássico",
      "Art déco"
    ],
    "answer": 1,
    "explanation": "A arquitetura gótica é marcada por arcos pontiagudos, abóbadas e vitrais."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o país de origem do taekwondo?",
    "options": [
      "Japão",
      "Coreia",
      "China",
      "Tailândia"
    ],
    "answer": 1,
    "explanation": "O taekwondo é uma arte marcial desenvolvida na Coreia."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da medida da quantidade de matéria de um corpo?",
    "options": [
      "Densidade",
      "Massa",
      "Volume",
      "Pressão"
    ],
    "answer": 1,
    "explanation": "A massa mede a quantidade de matéria de um corpo."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é a capital da Letônia?",
    "options": [
      "Vilnius",
      "Riga",
      "Tallinn",
      "Minsk"
    ],
    "answer": 1,
    "explanation": "Riga é a capital da Letônia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do fenômeno em que a Lua parece mudar de formato ao longo do mês?",
    "options": [
      "Eclipses",
      "Fases lunares",
      "Precessão",
      "Marés"
    ],
    "answer": 1,
    "explanation": "As fases resultam da porção iluminada da Lua que vemos da Terra."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da famosa ópera de Bizet que tem uma protagonista cigarreira?",
    "options": [
      "Aida",
      "Carmen",
      "La Traviata",
      "O Barbeiro de Sevilha"
    ],
    "answer": 1,
    "explanation": "Carmen é uma ópera de Georges Bizet estreada em 1875."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é a capital do Laos?",
    "options": [
      "Phnom Penh",
      "Vientiane",
      "Bangkok",
      "Hanoi"
    ],
    "answer": 1,
    "explanation": "Vientiane é a capital do Laos."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do maior recife de coral do mundo?",
    "options": [
      "Recife de Belize",
      "Grande Barreira de Corais",
      "Recife de Ningaloo",
      "Triângulo de Coral"
    ],
    "answer": 1,
    "explanation": "A Grande Barreira de Corais fica na costa nordeste da Austrália."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do instrumento que registra a pressão atmosférica?",
    "options": [
      "Barômetro",
      "Anemômetro",
      "Higrômetro",
      "Pluviômetro"
    ],
    "answer": 0,
    "explanation": "O barômetro é usado para medir a pressão atmosférica."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é a capital da Hungria?",
    "options": [
      "Praga",
      "Budapeste",
      "Bucareste",
      "Belgrado"
    ],
    "answer": 1,
    "explanation": "Budapeste é a capital da Hungria."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da técnica agrícola de cultivar plantas sem solo, usando solução nutritiva?",
    "options": [
      "Hidroponia",
      "Rotação de culturas",
      "Terraceamento",
      "Compostagem"
    ],
    "answer": 0,
    "explanation": "Na hidroponia, as raízes recebem água e nutrientes sem solo convencional."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do personagem principal da série de livros 'Percy Jackson'?",
    "options": [
      "Harry Potter",
      "Percy Jackson",
      "Artemis Fowl",
      "Eragon"
    ],
    "answer": 1,
    "explanation": "Percy Jackson é um semideus filho de Poseidon na série de Rick Riordan."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'O Rei Leão', qual é o nome do pai de Simba?",
    "options": [
      "Scar",
      "Mufasa",
      "Rafiki",
      "Zazu"
    ],
    "answer": 1,
    "explanation": "Mufasa é o pai de Simba e rei das Terras do Reino."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Em 'De Volta para o Futuro', qual é o sobrenome de Marty?",
    "options": [
      "McFly",
      "Brown",
      "Tannen",
      "Wilson"
    ],
    "answer": 0,
    "explanation": "Marty McFly é o protagonista da trilogia."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual atriz interpreta Hermione Granger nos filmes de Harry Potter?",
    "options": [
      "Emma Stone",
      "Emma Watson",
      "Keira Knightley",
      "Natalie Portman"
    ],
    "answer": 1,
    "explanation": "Emma Watson interpreta Hermione Granger na série de filmes."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Em 'Jurassic Park', qual tipo de animal é recriado por meio de engenharia genética?",
    "options": [
      "Mamutes",
      "Dinossauros",
      "Dodos",
      "Tigres-dentes-de-sabre"
    ],
    "answer": 1,
    "explanation": "A trama gira em torno de dinossauros recriados a partir de DNA antigo."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do reino fictício governado por T'Challa no universo Marvel?",
    "options": [
      "Genosha",
      "Wakanda",
      "Latveria",
      "Sokovia"
    ],
    "answer": 1,
    "explanation": "Wakanda é a nação fictícia associada ao Pantera Negra."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'O Poderoso Chefão', qual é o sobrenome da família central?",
    "options": [
      "Soprano",
      "Corleone",
      "Capone",
      "Barzini"
    ],
    "answer": 1,
    "explanation": "A família Corleone está no centro da história de O Poderoso Chefão."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do robô protagonista do filme da Pixar lançado em 2008?",
    "options": [
      "EVE",
      "WALL·E",
      "R2-D2",
      "Baymax"
    ],
    "answer": 1,
    "explanation": "WALL·E é um robô compactador de lixo que protagoniza a animação."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual personagem da saga 'Star Wars' é conhecido como o mestre Jedi de Luke Skywalker?",
    "options": [
      "Obi-Wan Kenobi",
      "Han Solo",
      "Chewbacca",
      "Lando Calrissian"
    ],
    "answer": 0,
    "explanation": "Obi-Wan orienta Luke no início de sua jornada Jedi."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Em 'Divertida Mente', qual emoção é representada pela cor azul?",
    "options": [
      "Alegria",
      "Raiva",
      "Tristeza",
      "Nojinho"
    ],
    "answer": 2,
    "explanation": "Tristeza é representada em azul na animação."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do arqueólogo aventureiro interpretado por Harrison Ford?",
    "options": [
      "Rick Deckard",
      "Indiana Jones",
      "Han Solo",
      "Jack Ryan"
    ],
    "answer": 1,
    "explanation": "Indiana Jones é o personagem central da franquia de aventura."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da escola de monstros no filme 'Monstros S.A.'?",
    "options": [
      "Universidade Monstros",
      "Monstros S.A.",
      "Não há escola na história",
      "Instituto Medonho"
    ],
    "answer": 0,
    "explanation": "A Universidade Monstros aparece no filme que conta a origem de Mike e Sulley."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'O Senhor dos Anéis', qual criatura é conhecida por dizer 'Meu precioso'?",
    "options": [
      "Saruman",
      "Gollum",
      "Gimli",
      "Boromir"
    ],
    "answer": 1,
    "explanation": "Gollum chama o Um Anel de 'meu precioso'."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual atriz interpreta Katniss Everdeen na franquia 'Jogos Vorazes'?",
    "options": [
      "Jennifer Lawrence",
      "Shailene Woodley",
      "Kristen Stewart",
      "Brie Larson"
    ],
    "answer": 0,
    "explanation": "Jennifer Lawrence interpreta Katniss Everdeen nos filmes."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do navio pirata de Jack Sparrow em 'Piratas do Caribe'?",
    "options": [
      "Holandês Voador",
      "Pérola Negra",
      "Interceptor",
      "Queen Anne's Revenge"
    ],
    "answer": 1,
    "explanation": "O Pérola Negra é o navio mais associado a Jack Sparrow."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'Up: Altas Aventuras', qual é o nome do menino escoteiro?",
    "options": [
      "Russell",
      "Dug",
      "Kevin",
      "Carl"
    ],
    "answer": 0,
    "explanation": "Russell é o jovem escoteiro que acompanha Carl na aventura."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual personagem da DC Comics é o alter ego de Bruce Wayne?",
    "options": [
      "Superman",
      "Batman",
      "Flash",
      "Aquaman"
    ],
    "answer": 1,
    "explanation": "Bruce Wayne combate o crime como Batman."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do planeta natal do Superman?",
    "options": [
      "Tatooine",
      "Krypton",
      "Vulcano",
      "Asgard"
    ],
    "answer": 1,
    "explanation": "Superman nasceu no planeta Krypton."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Em 'Ratatouille', qual é o nome do rato que sonha em ser chef?",
    "options": [
      "Émile",
      "Remy",
      "Linguini",
      "Django"
    ],
    "answer": 1,
    "explanation": "Remy é o rato protagonista apaixonado por culinária."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da protagonista do filme 'Legalmente Loira'?",
    "options": [
      "Elle Woods",
      "Cher Horowitz",
      "Mia Thermopolis",
      "Andy Sachs"
    ],
    "answer": 0,
    "explanation": "Elle Woods é a personagem interpretada por Reese Witherspoon."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "No universo de 'Avatar', como se chama o povo azul que vive em Pandora?",
    "options": [
      "Klingons",
      "Na'vi",
      "Wookiees",
      "Asgardianos"
    ],
    "answer": 1,
    "explanation": "Os Na'vi são os habitantes nativos de Pandora."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do dinossauro amigo de Hiccup em 'Como Treinar o Seu Dragão'?",
    "options": [
      "Banguela",
      "Fúria",
      "Dente-de-Sabre",
      "Soluço"
    ],
    "answer": 0,
    "explanation": "Banguela é um Fúria da Noite que cria um vínculo com Hiccup."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual personagem de 'Friends' trabalha como paleontólogo?",
    "options": [
      "Joey Tribbiani",
      "Ross Geller",
      "Chandler Bing",
      "Gunther"
    ],
    "answer": 1,
    "explanation": "Ross Geller é paleontólogo e trabalha com fósseis."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da cidade fictícia onde se passa boa parte de 'Stranger Things'?",
    "options": [
      "Riverdale",
      "Hawkins",
      "Sunnydale",
      "Stars Hollow"
    ],
    "answer": 1,
    "explanation": "Hawkins é a cidade fictícia do estado de Indiana na série."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual ator interpretou o personagem Neo na trilogia original de 'Matrix'?",
    "options": [
      "Brad Pitt",
      "Keanu Reeves",
      "Christian Bale",
      "Tom Cruise"
    ],
    "answer": 1,
    "explanation": "Keanu Reeves interpreta Neo nos filmes Matrix."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Em 'A Fantástica Fábrica de Chocolate', qual é o nome do excêntrico dono da fábrica?",
    "options": [
      "Willy Wonka",
      "Charles Xavier",
      "Walter White",
      "Edward Scissorhands"
    ],
    "answer": 0,
    "explanation": "Willy Wonka é o chocolatier criador da fábrica fantástica."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da princesa protagonista do filme 'Valente' (Brave)?",
    "options": [
      "Moana",
      "Merida",
      "Rapunzel",
      "Tiana"
    ],
    "answer": 1,
    "explanation": "Merida é a princesa arqueira protagonista de Valente."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Em 'Oppenheimer', qual cientista é interpretado por Cillian Murphy?",
    "options": [
      "Albert Einstein",
      "J. Robert Oppenheimer",
      "Niels Bohr",
      "Enrico Fermi"
    ],
    "answer": 1,
    "explanation": "Cillian Murphy interpreta o físico J. Robert Oppenheimer."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual filme de animação apresenta a família Madrigal e a casa mágica Casita?",
    "options": [
      "Encanto",
      "Coco",
      "Viva: A Vida é uma Festa",
      "Luca"
    ],
    "answer": 0,
    "explanation": "Encanto acompanha a família Madrigal em uma casa mágica na Colômbia."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do protagonista da franquia 'Missão: Impossível'?",
    "options": [
      "Jason Bourne",
      "Ethan Hunt",
      "James Bond",
      "Jack Reacher"
    ],
    "answer": 1,
    "explanation": "Ethan Hunt é o agente interpretado por Tom Cruise."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'Coco', qual instrumento Miguel deseja tocar?",
    "options": [
      "Violino",
      "Piano",
      "Violão",
      "Trompete"
    ],
    "answer": 2,
    "explanation": "Miguel sonha em ser músico e toca violão."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual atriz interpreta a personagem Barbie no filme de 2023?",
    "options": [
      "Margot Robbie",
      "Anne Hathaway",
      "Scarlett Johansson",
      "Florence Pugh"
    ],
    "answer": 0,
    "explanation": "Margot Robbie protagoniza o filme Barbie de 2023."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do vilão principal do primeiro filme 'Os Vingadores' (2012)?",
    "options": [
      "Ultron",
      "Loki",
      "Thanos",
      "Red Skull"
    ],
    "answer": 1,
    "explanation": "Loki é o antagonista central do primeiro filme dos Vingadores."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual personagem da animação 'Kung Fu Panda' é conhecido como o Dragão Guerreiro?",
    "options": [
      "Mestre Shifu",
      "Po",
      "Tigresa",
      "Tai Lung"
    ],
    "answer": 1,
    "explanation": "Po é escolhido como o Dragão Guerreiro."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome da cidade onde se passa o filme 'Batman: O Cavaleiro das Trevas'?",
    "options": [
      "Metropolis",
      "Gotham City",
      "Central City",
      "Star City"
    ],
    "answer": 1,
    "explanation": "Gotham City é a cidade fictícia protegida por Batman."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "No filme 'A Origem' (Inception), qual objeto o personagem Cobb usa como totem?",
    "options": [
      "Um dado",
      "Um pião",
      "Uma moeda",
      "Um relógio"
    ],
    "answer": 1,
    "explanation": "Cobb usa um pião para testar se está sonhando."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do protagonista do filme 'Gladiador', interpretado por Russell Crowe?",
    "options": [
      "Commodus",
      "Maximus",
      "Lucius",
      "Titus"
    ],
    "answer": 1,
    "explanation": "Maximus é o general romano que busca justiça no filme."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do urso protagonista dos filmes 'Paddington'?",
    "options": [
      "Winnie",
      "Baloo",
      "Paddington",
      "Rupert"
    ],
    "answer": 2,
    "explanation": "Paddington é o urso peruano que chega a Londres."
  },
  {
    "type": "normal",
    "difficulty": "Difícil",
    "category": "FILMES E SÉRIES",
    "question": "Em 'A Pequena Sereia', qual é o nome do caranguejo conselheiro de Tritão?",
    "options": [
      "Sebastião",
      "Linguado",
      "Úrsula",
      "Eric"
    ],
    "answer": 0,
    "explanation": "Sebastião é o caranguejo que aconselha o rei Tritão."
  },
  {
    "type": "normal",
    "difficulty": "Fácil",
    "category": "FILMES E SÉRIES",
    "question": "Qual é o nome do reino gelado em 'As Crônicas de Nárnia: O Leão, a Feiticeira e o Guarda-Roupa'?",
    "options": [
      "Arendelle",
      "Nárnia",
      "Oz",
      "Terabítia"
    ],
    "answer": 1,
    "explanation": "Nárnia é o mundo fantástico dominado pela Feiticeira Branca no início da história."
  },
  {
    "type": "normal",
    "difficulty": "Média",
    "category": "FILMES E SÉRIES",
    "question": "Qual personagem de 'The Office' é gerente regional da filial de Scranton no início da série?",
    "options": [
      "Jim Halpert",
      "Dwight Schrute",
      "Michael Scott",
      "Andy Bernard"
    ],
    "answer": 2,
    "explanation": "Michael Scott é o gerente regional interpretado por Steve Carell."
  }
];

const $ = (id) => document.getElementById(id);
let selectedCount = 10, round = [], position = 0;
const homeScreen = $("home-screen"), quizScreen = $("quiz-screen"), endScreen = $("end-screen");

function shuffle(items){const copy=[...items];for(let i=copy.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[copy[i],copy[j]]=[copy[j],copy[i]];}return copy;}
function updateCount(value){selectedCount=Math.max(5,Math.min(30,Number(value)||10));$("question-count").value=selectedCount;$("count-value").textContent=selectedCount;}
function buildRound(count){
  const pool=shuffle(QUESTIONS);
  if(pool.length<count){throw new Error("O banco ainda não tem perguntas suficientes para esta rodada.");}
  return pool.slice(0,count).map(q=>({...q,options:shuffle(q.options.map((label,index)=>({label,correct:index===q.answer})))}));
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
