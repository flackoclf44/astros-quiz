const QUESTIONS = [
{type:"normal",difficulty:"Fácil",category:"GEOGRAFIA",question:"Qual é a capital da Austrália?",options:["Sydney","Melbourne","Camberra","Perth"],answer:2,explanation:"Camberra é a capital da Austrália desde 1913."},
{type:"normal",difficulty:"Fácil",category:"CIÊNCIAS",question:"Qual planeta é conhecido como Planeta Vermelho?",options:["Vênus","Marte","Júpiter","Mercúrio"],answer:1,explanation:"A aparência avermelhada de Marte vem principalmente de óxidos de ferro em sua superfície."},
{type:"normal",difficulty:"Média",category:"CULTURA GERAL",question:"Qual destes animais é um mamífero que põe ovos?",options:["Canguru","Ornitorrinco","Coala","Morcego"],answer:1,explanation:"O ornitorrinco é um monotremado: um mamífero que põe ovos."},
{type:"normal",difficulty:"Fácil",category:"HISTÓRIA",question:"Em que país surgiram os Jogos Olímpicos da Antiguidade?",options:["Itália","Egito","Grécia","Turquia"],answer:2,explanation:"Os Jogos Olímpicos antigos surgiram na cidade de Olímpia, na Grécia."},
{type:"normal",difficulty:"Média",category:"CIÊNCIAS",question:"Qual é o único metal que é líquido em temperatura ambiente?",options:["Mercúrio","Alumínio","Cobre","Ferro"],answer:0,explanation:"O mercúrio é líquido em condições ambientes comuns."},
{type:"normal",difficulty:"Fácil",category:"CORPO HUMANO",question:"Quantos ossos tem, em média, o corpo de um adulto?",options:["106","206","306","406"],answer:1,explanation:"O esqueleto adulto geralmente tem 206 ossos."},
{type:"normal",difficulty:"Média",category:"GEOGRAFIA",question:"Qual é o maior país do mundo em extensão territorial?",options:["Canadá","China","Estados Unidos","Rússia"],answer:3,explanation:"A Rússia é o maior país do mundo em área territorial."},
{type:"normal",difficulty:"Fácil",category:"NATUREZA",question:"Como se chama o processo pelo qual as plantas produzem alimento usando luz?",options:["Fermentação","Fotossíntese","Respiração","Polinização"],answer:1,explanation:"Na fotossíntese, plantas usam energia luminosa para converter água e dióxido de carbono em açúcares."},
{type:"normal",difficulty:"Média",category:"LITERATURA",question:"Quem escreveu 'Dom Casmurro'?",options:["José de Alencar","Machado de Assis","Clarice Lispector","Jorge Amado"],answer:1,explanation:"Dom Casmurro foi publicado em 1899 e é um dos romances mais conhecidos de Machado de Assis."},
{type:"normal",difficulty:"Fácil",category:"MATEMÁTICA",question:"Quanto é 15% de 200?",options:["15","20","30","35"],answer:2,explanation:"15% de 200 é 0,15 × 200 = 30."},
{type:"normal",difficulty:"Média",category:"ANIMAIS",question:"Qual destes animais tem três corações?",options:["Tubarão","Polvo","Golfinho","Cavalo-marinho"],answer:1,explanation:"Polvos têm três corações: dois bombeiam sangue para as brânquias e um para o corpo."},
{type:"normal",difficulty:"Fácil",category:"CINEMA",question:"Qual é o nome do brinquedo cowboy de 'Toy Story'?",options:["Buzz","Woody","Andy","Rex"],answer:1,explanation:"Woody é o boneco cowboy protagonista da franquia Toy Story."},
{type:"normal",difficulty:"Média",category:"GEOGRAFIA",question:"Qual é o oceano que banha a costa leste do Brasil?",options:["Pacífico","Índico","Atlântico","Glacial Ártico"],answer:2,explanation:"A costa brasileira está voltada para o Oceano Atlântico."},
{type:"normal",difficulty:"Fácil",category:"MÚSICA",question:"Quantas teclas tem um piano padrão moderno?",options:["66","76","88","98"],answer:2,explanation:"O piano moderno padrão possui 88 teclas: 52 brancas e 36 pretas."},
{type:"normal",difficulty:"Difícil",category:"CIÊNCIAS",question:"Qual elemento químico tem o símbolo W?",options:["Tungstênio","Vanádio","Ítrio","Titânio"],answer:0,explanation:"W é o símbolo do tungstênio, também conhecido como wolfrâmio."},
{type:"normal",difficulty:"Média",category:"HISTÓRIA",question:"Em que ano o ser humano pisou na Lua pela primeira vez?",options:["1959","1965","1969","1972"],answer:2,explanation:"A missão Apollo 11 levou os primeiros seres humanos à superfície lunar em julho de 1969."},
{type:"normal",difficulty:"Fácil",category:"ESPORTE",question:"Quantos jogadores de cada equipe começam uma partida de futebol em campo?",options:["9","10","11","12"],answer:2,explanation:"Cada equipe inicia a partida com 11 jogadores em campo."},
{type:"normal",difficulty:"Média",category:"GEOGRAFIA",question:"Qual é o menor país do mundo em área?",options:["Mônaco","San Marino","Vaticano","Liechtenstein"],answer:2,explanation:"O Estado da Cidade do Vaticano é o menor país soberano do mundo em área."},
{type:"normal",difficulty:"Fácil",category:"CIÊNCIAS",question:"Qual gás os seres humanos precisam absorver para respirar?",options:["Hidrogênio","Oxigênio","Hélio","Metano"],answer:1,explanation:"O oxigênio é utilizado pelas células no processo de produção de energia."},
{type:"normal",difficulty:"Média",category:"GASTRONOMIA",question:"De qual país é originária a pizza moderna?",options:["França","Grécia","Itália","Espanha"],answer:2,explanation:"A pizza moderna é associada a Nápoles, na Itália."},
{type:"normal",difficulty:"Média",category:"CULTURA GERAL",question:"Qual instrumento mede a pressão atmosférica?",options:["Termômetro","Barômetro","Higrômetro","Anemômetro"],answer:1,explanation:"O barômetro mede a pressão exercida pela atmosfera."},
{type:"normal",difficulty:"Fácil",category:"ANIMAIS",question:"Qual é o maior animal do planeta?",options:["Elefante-africano","Tubarão-baleia","Baleia-azul","Girafa"],answer:2,explanation:"A baleia-azul é o maior animal conhecido, podendo superar 30 metros de comprimento."},
{type:"normal",difficulty:"Difícil",category:"ASTRONOMIA",question:"Qual é o nome da galáxia mais próxima da Via Láctea entre as grandes galáxias?",options:["Galáxia do Triângulo","Andrômeda","Sombrero","Olho Negro"],answer:1,explanation:"A galáxia de Andrômeda é a grande galáxia espiral mais próxima da Via Láctea."},
{type:"normal",difficulty:"Média",category:"TECNOLOGIA",question:"O que significa a sigla WWW?",options:["World Wide Web","Wide World Window","Web World Wire","World Web Work"],answer:0,explanation:"WWW significa World Wide Web, sistema de documentos interligados acessados pela internet."},
{type:"normal",difficulty:"Fácil",category:"BRASIL",question:"Qual é o maior estado brasileiro em área?",options:["Pará","Amazonas","Mato Grosso","Minas Gerais"],answer:1,explanation:"O Amazonas é o maior estado brasileiro em extensão territorial."},
{type:"normal",difficulty:"Média",category:"CINEMA",question:"Qual diretor criou a trilogia original de 'O Senhor dos Anéis' no cinema?",options:["James Cameron","Peter Jackson","George Lucas","Christopher Nolan"],answer:1,explanation:"Peter Jackson dirigiu a trilogia cinematográfica lançada entre 2001 e 2003."},
{type:"normal",difficulty:"Fácil",category:"MATEMÁTICA",question:"Quantos lados tem um hexágono?",options:["5","6","7","8"],answer:1,explanation:"O prefixo 'hexa' indica seis; um hexágono tem seis lados."},
{type:"normal",difficulty:"Média",category:"CIÊNCIAS",question:"Qual vitamina é produzida pelo corpo com a ajuda da luz solar?",options:["Vitamina A","Vitamina C","Vitamina D","Vitamina K"],answer:2,explanation:"A exposição da pele à radiação UVB ajuda o organismo a produzir vitamina D."},
{type:"normal",difficulty:"Difícil",category:"GEOGRAFIA",question:"Qual é a capital da Mongólia?",options:["Astana","Tashkent","Ulan Bator","Bishkek"],answer:2,explanation:"Ulan Bator, também grafada Ulaanbaatar, é a capital da Mongólia."},
{type:"normal",difficulty:"Fácil",category:"CULTURA POP",question:"Qual personagem da Nintendo é conhecido por salvar a princesa Peach?",options:["Sonic","Mario","Kirby","Link"],answer:1,explanation:"Mario é o personagem principal da franquia de jogos da Nintendo."},
{type:"normal",difficulty:"Média",category:"CIÊNCIAS",question:"Qual é a unidade básica de informação na computação?",options:["Byte","Bit","Pixel","Hertz"],answer:1,explanation:"O bit é a menor unidade de informação digital, podendo representar 0 ou 1."},
{type:"normal",difficulty:"Fácil",category:"GEOGRAFIA",question:"Em qual continente fica o Egito?",options:["Ásia","Europa","África","Oceania"],answer:2,explanation:"A maior parte do território egípcio fica no nordeste da África."},
{type:"normal",difficulty:"Média",category:"HISTÓRIA",question:"Qual civilização construiu Machu Picchu?",options:["Maia","Asteca","Inca","Olmeca"],answer:2,explanation:"Machu Picchu é uma antiga cidade construída pelo Império Inca, no atual Peru."},
{type:"current",difficulty:"Média",category:"YOUTUBE • 2026",question:"Segundo a retrospectiva do YouTube Brasil de 2026, qual jogo apareceu entre os temas em alta?",options:["Minecraft 2","Grand Theft Auto VI","The Sims 5","EA Sports FC 27"],answer:1,explanation:"GTA VI apareceu na lista de temas em alta do YouTube Brasil em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Fácil",category:"YOUTUBE • 2026",question:"Qual artista aparece entre os nomes de destaque nos temas em alta do YouTube Brasil em 2026?",options:["Shakira","Adele","Dua Lipa","Beyoncé"],answer:0,explanation:"Shakira aparece entre os temas em alta do YouTube Brasil em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Média",category:"MÚSICA • 2026",question:"Qual música de Pedro Sampaio, MC Meno K e Melody entrou no Top Músicas do YouTube Brasil em 2026?",options:["Pipoco","JETSKI","Nosso Quadro","Tá OK"],answer:1,explanation:"'JETSKI', de Pedro Sampaio, MC Meno K e Melody, ficou em destaque no ranking anual do YouTube Brasil.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Média",category:"CRIADORES • 2026",question:"Quem liderou a lista de criadores que mais ganharam inscritos no Brasil no YouTube em 2026?",options:["Natan por Aí","Emilly Vick","Bispo Bruno Leonardo","Rafa & Luiz"],answer:2,explanation:"Bispo Bruno Leonardo liderou o ranking brasileiro de criadores por crescimento de inscritos em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Fácil",category:"TIKTOK • 2026",question:"Qual tendência nostálgica apareceu entre os assuntos globais em alta no TikTok em 2026?",options:["2006 é o novo 1996","2026 é o novo 2016","2016 é o novo 2006","Anos 90 voltaram"],answer:1,explanation:"O TikTok apontou '2026 é o novo 2016' como uma das tendências globais do ano.",source:"TikTok Newsroom (04/12/2026)",url:"https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"},
{type:"current",difficulty:"Média",category:"TIKTOK • 2026",question:"Qual destas tendências foi listada pelo TikTok entre as tendências brasileiras de 2026?",options:["Morango Cravejado","Café com glitter","Pão de nuvem azul","Uva do deserto"],answer:0,explanation:"'Morango Cravejado' apareceu na lista de tendências do TikTok Brasil em 2026.",source:"TikTok Newsroom (04/12/2026)",url:"https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"},
{type:"current",difficulty:"Fácil",category:"CULTURA POP • 2026",question:"Qual anime apareceu entre os temas em alta do YouTube Brasil em 2026?",options:["One Piece","Jujutsu Kaisen","Naruto","Demon Slayer"],answer:1,explanation:"Jujutsu Kaisen apareceu na lista de temas em alta do YouTube Brasil em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Média",category:"MÚSICA • 2026",question:"Qual faixa de ZXKAI e slxughter apareceu em destaque no ranking de músicas em Shorts no Brasil em 2026?",options:["NO BATIDÃO","Dança do Robô","Vai no Passinho","Senta e Rebola"],answer:0,explanation:"'NO BATIDÃO', de ZXKAI e slxughter, ficou entre as músicas mais usadas em Shorts no Brasil em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Média",category:"ENTRETENIMENTO • 2026",question:"Qual destes títulos apareceu entre os destaques de TV e filmes citados pelo TikTok Brasil em 2026?",options:["Oppenheimer 2","Homem-Aranha: Um Novo Dia","Frozen 3","Avatar 4"],answer:1,explanation:"Homem-Aranha: Um Novo Dia apareceu na lista de destaques de TV e filmes do TikTok Brasil em 2026.",source:"TikTok Newsroom (04/12/2026)",url:"https://newsroom.tiktok.com/tiktok-revela-as-tendncias-e-os-momentos-que-marcaram-2026-no-brasil-e-no-mundo?lang=pt-BR"},
{type:"current",difficulty:"Fácil",category:"CRIADORES • 2026",question:"Qual criador apareceu no Top 5 de novos inscritos do YouTube Brasil em 2026?",options:["Natan por Aí","MrBeast","Felipe Neto","Whindersson Nunes"],answer:0,explanation:"Natan por Aí apareceu entre os cinco criadores que mais conquistaram inscritos no Brasil em 2026.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"},
{type:"current",difficulty:"Média",category:"MÚSICA • 2026",question:"Com qual artista Burna Boy lançou 'Dai Dai', faixa citada no Top Músicas do YouTube Brasil em 2026?",options:["Anitta","Shakira","Rosalía","Karol G"],answer:1,explanation:"'Dai Dai' é uma colaboração de Shakira e Burna Boy citada na retrospectiva musical do YouTube.",source:"YouTube — Cultura e Tendências (03/12/2026)",url:"https://blog.youtube/intl/pt-br/culture-and-trends/os-principais-criadores-musicas-e-temas-em-alta-no-youtube-no-brasil-em-2026/"}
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
