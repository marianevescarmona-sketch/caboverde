import { useState, useEffect } from "react";

const DEFAULT_PLAYERS = ["Jogador 1","Jogador 2","Jogador 3","Jogador 4","Jogador 5"];
const PLAYERS_KEY = "cvquiz_players_v1";

const PASTEL = {
  blue:   { bg:"#dbeafe", border:"#93c5fd", text:"#1e40af", dark:"#1e3a8a" },
  pink:   { bg:"#fce7f3", border:"#f9a8d4", text:"#9d174d", dark:"#831843" },
  mint:   { bg:"#d1fae5", border:"#6ee7b7", text:"#065f46", dark:"#064e3b" },
  peach:  { bg:"#ffedd5", border:"#fdba74", text:"#9a3412", dark:"#7c2d12" },
  lav:    { bg:"#ede9fe", border:"#c4b5fd", text:"#5b21b6", dark:"#4c1d95" },
  yellow: { bg:"#fef9c3", border:"#fde047", text:"#713f12", dark:"#451a03" },
  sky:    { bg:"#e0f2fe", border:"#7dd3fc", text:"#0c4a6e", dark:"#082f49" },
  rose:   { bg:"#ffe4e6", border:"#fca5a5", text:"#991b1b", dark:"#7f1d1d" },
  sage:   { bg:"#f0fdf4", border:"#86efac", text:"#14532d", dark:"#052e16" },
  teal:   { bg:"#ccfbf1", border:"#5eead4", text:"#134e4a", dark:"#042f2e" },
};

const LEVEL_COLORS = [
  PASTEL.sky, PASTEL.peach, PASTEL.lav, PASTEL.yellow, PASTEL.mint,
  PASTEL.rose, PASTEL.blue, PASTEL.sage, PASTEL.pink, PASTEL.teal
];

const LEVELS = [
  {
    id:1, title:"Geografia & Ilhas", icon:"🗺️",
    intro:"Bem-vindo ao arquipélago mais bonito do Atlântico! Cabo Verde é um puzzle de dez ilhas, cada uma com a sua alma. Será que conheces este mosaico de pedra e vento?",
    questions:[
      { q:"Quantas ilhas compõem o arquipélago de Cabo Verde?", opts:["8","9","10","11"], a:2,
        exp:"✅ Correto: Cabo Verde tem 10 ilhas — Santo Antão, São Vicente, Santa Luzia, São Nicolau, Sal, Boa Vista, Maio, Santiago, Fogo e Brava.\n❌ 8 e 9 estão errados porque não contam todas as ilhas do arquipélago.\n❌ 11 está errado — não existe uma 11ª ilha habitada ou oficialmente reconhecida." },
      { q:"Qual é a capital de Cabo Verde?", opts:["Mindelo","São Filipe","Praia","Santa Maria"], a:2,
        exp:"✅ Correto: A Praia, em Santiago, é a capital e maior cidade desde a independência em 1975.\n❌ Mindelo é a segunda maior cidade e capital cultural, mas fica em São Vicente.\n❌ São Filipe é apenas a capital da ilha do Fogo.\n❌ Santa Maria é uma localidade turística na ilha do Sal, não uma capital." },
      { q:"Qual é a ilha mais a oeste do arquipélago?", opts:["Santo Antão","Brava","Santa Luzia","São Nicolau"], a:1,
        exp:"✅ Correto: A Brava é a ilha mais ocidental e a mais pequena entre as habitadas.\n❌ Santo Antão é a mais a noroeste do grupo Barlavento, mas não a mais ocidental de todas.\n❌ Santa Luzia fica entre Santo Antão e São Nicolau, não é a mais ocidental.\n❌ São Nicolau fica no centro do grupo Barlavento." },
      { q:"O arquipélago de Cabo Verde fica a que distância aproximada da costa africana?", opts:["200 km","450 km","700 km","1000 km"], a:1,
        exp:"✅ Correto: Cabo Verde situa-se a cerca de 450 km a oeste da costa senegalesa.\n❌ 200 km seria muito próximo — estaria quase no limite da plataforma continental africana.\n❌ 700 km colocaria o arquipélago no meio do Atlântico.\n❌ 1000 km estaria quase a meio caminho das Américas." },
      { q:"Qual é a ilha mais plana e com mais turismo de praia?", opts:["Maio","Sal","Santiago","Fogo"], a:1,
        exp:"✅ Correto: A ilha do Sal, com as famosas praias de Santa Maria, é o principal destino de turismo de praia.\n❌ Maio também é plana e tem praias bonitas, mas ainda é muito menos desenvolvida turisticamente.\n❌ Santiago tem praias mas é montanhosa e o turismo é mais urbano e cultural.\n❌ Fogo é dominado pelo vulcão e tem paisagem muito acidentada." },
      { q:"Qual é o ponto mais alto de Cabo Verde?", opts:["Monte Verde","Pico do Fogo","Serra Malagueta","Monte Gordo"], a:1,
        exp:"✅ Correto: O Pico do Fogo, com 2829 metros, é o ponto mais alto — e um vulcão ativo.\n❌ Monte Verde, em São Vicente, tem apenas 750 metros.\n❌ Serra Malagueta, em Santiago, tem cerca de 1400 metros.\n❌ Monte Gordo, em São Nicolau, tem cerca de 1300 metros." },
      { q:"A cidade de Mindelo fica em que ilha?", opts:["Santiago","São Nicolau","São Vicente","Santo Antão"], a:2,
        exp:"✅ Correto: Mindelo é a capital da ilha de São Vicente, conhecida como capital cultural de Cabo Verde.\n❌ A capital de Santiago é a Praia.\n❌ São Nicolau tem como cidade principal a Ribeira Brava.\n❌ Santo Antão tem como vila principal o Porto Novo ou Ribeira Grande." },
      { q:"Qual é a única ilha de Cabo Verde completamente desabitada?", opts:["Raso","Santa Luzia","Branco","Rombos"], a:1,
        exp:"✅ Correto: Santa Luzia é a única ilha oficialmente desabitada, sendo uma reserva natural protegida.\n❌ Raso, Branco e os Rombos são ilhéus (muito mais pequenos que ilhas), também desabitados, mas não são classificados como ilhas principais." },
      { q:"As ilhas de Cabo Verde dividem-se em dois grupos. Quais são?", opts:["Norte e Sul","Barlavento e Sotavento","Oriental e Ocidental","Grande e Pequena"], a:1,
        exp:"✅ Correto: Barlavento (ilhas do norte, 'acima do vento') e Sotavento (ilhas do sul, 'sob o vento') são os dois grupos.\n❌ Norte/Sul seria uma simplificação geográfica não oficial.\n❌ Oriental/Ocidental não é a classificação usada.\n❌ Grande/Pequena nunca foi uma classificação reconhecida." },
      { q:"Qual é a segunda maior cidade de Cabo Verde?", opts:["Assomada","Santa Maria","Mindelo","São Filipe"], a:2,
        exp:"✅ Correto: Mindelo, em São Vicente, é a segunda maior cidade com cerca de 70 000 habitantes.\n❌ Assomada é uma cidade interior de Santiago, muito menor.\n❌ Santa Maria é uma localidade turística do Sal, não chega ao tamanho de Mindelo.\n❌ São Filipe, no Fogo, é uma cidade pequena." },
      { q:"Em que oceano se situa Cabo Verde?", opts:["Oceano Índico","Oceano Pacífico","Oceano Atlântico","Mar Mediterrâneo"], a:2,
        exp:"✅ Correto: Cabo Verde está no Oceano Atlântico, na região da Macaronésia.\n❌ O Oceano Índico banha a costa oriental de África — Cabo Verde fica a ocidente.\n❌ O Oceano Pacífico fica do outro lado do globo.\n❌ O Mar Mediterrâneo é interno à Europa e Norte de África." },
      { q:"A ilha do Fogo é famosa por quê?", opts:["Dunas de areia","Vulcão ativo","Coral e mergulho","Florestas tropicais"], a:1,
        exp:"✅ Correto: O Pico do Fogo é um vulcão ativo que erupcionou pela última vez em 2014-2015.\n❌ As dunas de areia são características do Sal e Boa Vista.\n❌ O coral e mergulho são mais associados ao Sal e Boa Vista.\n❌ Florestas tropicais não existem em Cabo Verde — o clima é semiárido." },
      { q:"Qual ilha é conhecida pela produção histórica de sal?", opts:["Boa Vista","Maio","Sal","Santiago"], a:2,
        exp:"✅ Correto: A ilha do Sal deve o seu nome às salinas históricas de Pedra de Lume, dentro de um cratér vulcânico.\n❌ Boa Vista tem dunas e praias mas não tem salinas históricas famosas.\n❌ Maio é plana e tranquila, sem produção de sal notável.\n❌ Santiago é a ilha mais populosa e a sede do poder, não é conhecida pelo sal." },
      { q:"Qual é a ilha com maior população?", opts:["Sal","São Vicente","Fogo","Santiago"], a:3,
        exp:"✅ Correto: Santiago concentra cerca de 55% da população total de Cabo Verde, incluindo a capital Praia.\n❌ Sal é a terceira ilha em população, não a maior.\n❌ São Vicente é a segunda em população, com Mindelo.\n❌ Fogo tem uma população moderada, muito abaixo de Santiago." },
      { q:"Que tipo de clima predomina em Cabo Verde?", opts:["Tropical húmido","Mediterrânico","Semiárido subtropical","Equatorial"], a:2,
        exp:"✅ Correto: Clima semiárido subtropical, com pouca chuva e grande influência do vento Harmattan do Sahara.\n❌ Tropical húmido implicaria muita chuva — Cabo Verde tem chuva muito escassa.\n❌ Mediterrânico implica invernos chuvosos e verões secos — o padrão não se aplica.\n❌ Equatorial é quente e muito húmido — oposto do que existe em Cabo Verde." },
    ]
  },
  {
    id:2, title:"História Colonial & Independência", icon:"⚓",
    intro:"Das caravelas portuguesas ao hasteamento da bandeira nacional — a história de Cabo Verde é uma das mais fascinantes da África lusófona. Colonização, escravatura, resistência e liberdade. Preparados?",
    questions:[
      { q:"Em que ano os portugueses chegaram às ilhas desabitadas de Cabo Verde?", opts:["1436","1456","1488","1500"], a:1,
        exp:"✅ Correto: Os portugueses chegaram por volta de 1456, sendo Santiago e Fogo as primeiras ilhas descobertas.\n❌ 1436 é demasiado cedo — os portugueses ainda estavam a explorar a costa africana mais a norte.\n❌ 1488 foi o ano em que Bartolomeu Dias dobrou o Cabo da Boa Esperança.\n❌ 1500 foi o ano em que Cabral chegou ao Brasil — Cabo Verde já era colónia há décadas." },
      { q:"Qual foi a primeira cidade europeia fundada nos trópicos?", opts:["Praia","Assomada","Ribeira Grande","Mindelo"], a:2,
        exp:"✅ Correto: Ribeira Grande (hoje Cidade Velha), em Santiago, foi fundada em 1462 — a primeira cidade europeia nos trópicos.\n❌ A Praia só se tornou capital depois da decadência de Ribeira Grande, no século XVIII.\n❌ Assomada é uma cidade do interior de Santiago, fundada muito mais tarde.\n❌ Mindelo, em São Vicente, só foi desenvolvida no século XIX." },
      { q:"Cabo Verde foi importante no tráfico negreiro como ponto de quê?", opts:["Produção","Trânsito e redistribuição","Destino final","Resistência"], a:1,
        exp:"✅ Correto: Cabo Verde serviu como entreposto e ponto de redistribuição de escravos para as Américas.\n❌ As ilhas não tinham capacidade agrícola para ser ponto de produção em grande escala.\n❌ O destino final dos escravos eram as plantações das Américas (Brasil, Caraíbas, EUA).\n❌ Embora houvesse resistência, não é o papel histórico principal das ilhas no tráfico." },
      { q:"Em que ano Cabo Verde alcançou a independência?", opts:["1973","1974","1975","1976"], a:2,
        exp:"✅ Correto: A independência foi proclamada a 5 de julho de 1975.\n❌ 1973 foi o ano em que a Guiné-Bissau declarou unilateralmente a independência.\n❌ 1974 foi o ano do 25 de Abril em Portugal — o processo de descolonização ainda estava a iniciar.\n❌ 1976 — Cabo Verde já era independente há um ano." },
      { q:"Que partido liderou a luta pela independência?", opts:["MpD","PAICV","PAIGC","UDC"], a:2,
        exp:"✅ Correto: O PAIGC, fundado por Amílcar Cabral em 1956, liderou a luta armada pela independência.\n❌ O MpD só foi criado em 1990, já na era democrática.\n❌ O PAICV é o partido que surgiu após a separação de Cabo Verde do PAIGC em 1981.\n❌ A UDC (depois UCID) é um partido democrata-cristão, nunca liderou a luta armada." },
      { q:"Quem foi o grande líder da luta pela independência?", opts:["Aristides Pereira","Pedro Pires","Amílcar Cabral","Luís Cabral"], a:2,
        exp:"✅ Correto: Amílcar Cabral foi o grande ideólogo e líder da luta anti-colonial, assassinado em 1973.\n❌ Aristides Pereira era dirigente do PAIGC mas não o líder máximo da luta armada.\n❌ Pedro Pires foi mais tarde Primeiro-Ministro e Presidente, mas não liderou a luta independentista.\n❌ Luís Cabral era irmão de Amílcar e tornou-se Presidente da Guiné-Bissau, não de Cabo Verde." },
      { q:"Quem foi o primeiro Presidente de Cabo Verde independente?", opts:["Pedro Pires","Amílcar Cabral","Aristides Pereira","Carlos Veiga"], a:2,
        exp:"✅ Correto: Aristides Pereira foi o primeiro Presidente, de 1975 a 1991.\n❌ Amílcar Cabral foi assassinado em 1973, antes da independência.\n❌ Pedro Pires foi Primeiro-Ministro no regime de partido único, depois Presidente de 2001-2011.\n❌ Carlos Veiga foi o primeiro Primeiro-Ministro democrático (1991), nunca Presidente." },
      { q:"A Cidade Velha foi classificada pela UNESCO em que ano?", opts:["1995","2001","2009","2015"], a:2,
        exp:"✅ Correto: Cidade Velha foi classificada como Património Mundial da UNESCO em 2009.\n❌ 1995 — a Cidade Velha ainda não tinha sido classificada nessa data.\n❌ 2001 — candidatura ainda em preparação.\n❌ 2015 — a classificação já tinha acontecido 6 anos antes." },
      { q:"Até quando durou o regime de partido único em Cabo Verde?", opts:["1981","1985","1990","1991"], a:3,
        exp:"✅ Correto: O regime de partido único (PAICV) durou até 1991, quando se realizaram as primeiras eleições multipartidárias.\n❌ 1981 foi quando o PAICV se separou do PAIGC — ainda dentro do partido único.\n❌ 1985 não houve mudança política relevante.\n❌ 1990 foi quando a Constituição foi revista para permitir o pluripartidarismo, mas as eleições foram em 1991." },
      { q:"Qual foi o grande flagelo natural que marcou a história colonial?", opts:["Furacões","Sismos","Fomes","Cheias"], a:2,
        exp:"✅ Correto: As fomes, causadas pela seca e pelo abandono colonial, mataram centenas de milhares ao longo dos séculos.\n❌ Furacões não afetam Cabo Verde — o arquipélago está fora da zona de furacões do Atlântico.\n❌ Sismos ocorrem mas não foram o principal flagelo histórico.\n❌ Cheias são raras numa terra tão árida." },
      { q:"A que país pertenceu Cabo Verde antes da independência?", opts:["Espanha","Brasil","Portugal","França"], a:2,
        exp:"✅ Correto: Cabo Verde foi colónia portuguesa durante mais de 500 anos.\n❌ Espanha nunca colonizou Cabo Verde, apenas as Ilhas Canárias (próximas).\n❌ O Brasil foi ele próprio uma colónia portuguesa.\n❌ França nunca controlou Cabo Verde." },
      { q:"Amílcar Cabral nasceu em que cidade?", opts:["Praia","Bafatá","Mindelo","Bissau"], a:1,
        exp:"✅ Correto: Amílcar Cabral nasceu em Bafatá, na Guiné-Bissau, em 1924, filho de pai cabo-verdiano.\n❌ Praia é a capital de Cabo Verde, mas Cabral não nasceu lá.\n❌ Mindelo era o centro cultural de Cabo Verde, mas não foi o local de nascimento de Cabral.\n❌ Bissau é a capital da Guiné-Bissau — Bafatá é uma cidade diferente, no interior do país." },
      { q:"Em que ano foi fundado o PAICV?", opts:["1975","1977","1981","1985"], a:2,
        exp:"✅ Correto: O PAICV foi fundado em 1981, após a separação de Cabo Verde do PAIGC conjunto com a Guiné-Bissau.\n❌ 1975 foi o ano da independência — o partido que governava era ainda o PAIGC.\n❌ 1977 — ainda sob o PAIGC conjunto.\n❌ 1985 — o PAICV já existia há 4 anos." },
      { q:"Qual foi a fome mais devastadora do século XX em Cabo Verde?", opts:["1730-1750","1830-1840","1940-1948","1960-1965"], a:2,
        exp:"✅ Correto: A fome de 1940-1948 matou cerca de 40 000 pessoas, quase 30% da população.\n❌ Os períodos do século XVIII e XIX também tiveram fomes, mas nenhuma com a escala documentada da de 1940-1948.\n❌ 1960-1965 foi um período de luta política, não de fome catastrófica registada." },
      { q:"Que potência europeia disputou Cabo Verde com Portugal no século XVI?", opts:["França","Inglaterra","Holanda","Espanha"], a:1,
        exp:"✅ Correto: Francis Drake e os ingleses saquearam Ribeira Grande em 1585, sendo a Inglaterra a maior rival.\n❌ A França também pirateou o arquipélago, mas foi menos sistemática que os ingleses.\n❌ A Holanda só se tornou potência colonial de relevo no século XVII.\n❌ A Espanha esteve unida a Portugal entre 1580-1640 (União Ibérica), por isso não era rival nesse período." },
    ]
  },
  {
    id:3, title:"Política & Governação", icon:"🏛️",
    intro:"Cabo Verde é considerado um dos exemplos mais sólidos de democracia em África. Mas como funciona o seu sistema político? Quem governa em 2026? Vamos descobrir!",
    questions:[
      { q:"Que tipo de regime político tem Cabo Verde?", opts:["Monarquia","República presidencial","República semipresidencial","Ditadura"], a:2,
        exp:"✅ Correto: República semipresidencial — o poder é partilhado entre o Presidente e o Primeiro-Ministro.\n❌ Monarquia implicaria um rei ou rainha — Cabo Verde nunca teve monarquia.\n❌ Numa república presidencial (como os EUA), o presidente concentra o poder executivo todo — não é o caso.\n❌ Ditadura é o oposto — Cabo Verde é referência de democracia em África." },
      { q:"Quantos deputados tem a Assembleia Nacional de Cabo Verde?", opts:["52","66","72","80"], a:2,
        exp:"✅ Correto: A Assembleia Nacional tem 72 deputados eleitos por sufrágio direto.\n❌ 52 é um número demasiado pequeno para um parlamento nacional.\n❌ 66 não é o número correto.\n❌ 80 excede o número real de deputados." },
      { q:"Em que ano ocorreram as primeiras eleições multipartidárias?", opts:["1989","1991","1993","1995"], a:1,
        exp:"✅ Correto: Em 1991 realizaram-se as primeiras eleições livres, vencidas pelo MpD.\n❌ 1989 — ainda não havia pluripartidarismo formal.\n❌ 1993 e 1995 — a democracia já estava consolidada há anos nessas datas." },
      { q:"Quem é o Presidente de Cabo Verde em 2026?", opts:["Pedro Pires","Aristides Pereira","José Maria Neves","Jorge Carlos Fonseca"], a:2,
        exp:"✅ Correto: José Maria Neves, antigo primeiro-ministro pelo PAICV, é Presidente desde novembro de 2021 e continua em funções em 2026.\n❌ Pedro Pires foi Presidente de 2001 a 2011.\n❌ Aristides Pereira foi o primeiro Presidente, de 1975 a 1991.\n❌ Jorge Carlos Fonseca foi Presidente de 2011 a 2021." },
      { q:"Quem é o Primeiro-Ministro de Cabo Verde em 2026?", opts:["José Maria Neves","Ulisses Correia Silva","Carlos Veiga","Janira Hopffer Almada"], a:1,
        exp:"✅ Correto: Ulisses Correia Silva, do MpD, é Primeiro-Ministro desde 2016, reeleito em 2021 e mantém o cargo em 2026.\n❌ José Maria Neves é o Presidente da República, não o Primeiro-Ministro.\n❌ Carlos Veiga foi o primeiro PM democrático, de 1991 a 2000.\n❌ Janira Hopffer Almada liderou o PAICV mas nunca foi PM." },
      { q:"Quantos concelhos (municípios) tem Cabo Verde?", opts:["17","22","25","30"], a:1,
        exp:"✅ Correto: Cabo Verde está dividido em 22 concelhos com os seus próprios órgãos de poder local.\n❌ 17 é o número de antes da reforma administrativa de 2005.\n❌ 25 e 30 excedem o número real de concelhos." },
      { q:"Qual é a avaliação democrática de Cabo Verde em África?", opts:["Considerado autoritário","Um dos menos democráticos","Um dos mais democráticos","Na média africana"], a:2,
        exp:"✅ Correto: Cabo Verde é consistentemente classificado como um dos países mais democráticos de África pelo Economist Intelligence Unit e Freedom House.\n❌ Autoritário é o oposto da realidade.\n❌ Menos democrático também contradiz todos os índices internacionais.\n❌ Na média africana subestima — Cabo Verde está muito acima da média." },
      { q:"A Constituição democrática de Cabo Verde foi aprovada em que ano?", opts:["1975","1981","1992","2001"], a:2,
        exp:"✅ Correto: A Constituição democrática foi aprovada em 1992, estabelecendo o multipartidarismo e direitos fundamentais.\n❌ 1975 foi a independência — a primeira Constituição era de partido único.\n❌ 1981 foi a fundação do PAICV — ainda sem democracia pluripartidária.\n❌ 2001 não houve nova Constituição, apenas eleições." },
      { q:"Qual é a moeda de Cabo Verde?", opts:["Franco CFA","Escudo Cabo-verdiano","Euro","Dobra"], a:1,
        exp:"✅ Correto: O Escudo Cabo-verdiano (CVE), com paridade fixa ao Euro garantida por Portugal desde 1999.\n❌ O Franco CFA é usado em países francófonos de África Ocidental.\n❌ O Euro é a moeda europeia — Cabo Verde não é membro da UE.\n❌ A Dobra é a moeda de São Tomé e Príncipe." },
      { q:"Cabo Verde faz parte de que organização regional africana?", opts:["CEDEAO","SADC","UA apenas","COMESA"], a:0,
        exp:"✅ Correto: Cabo Verde é membro da CEDEAO (Comunidade Económica dos Estados da África Ocidental).\n❌ A SADC é para a África Austral — Cabo Verde fica na África Ocidental.\n❌ Cabo Verde é membro da UA mas também de organizações regionais.\n❌ O COMESA é uma organização da África Oriental e Austral." },
      { q:"Em que ano Cabo Verde saiu da lista de países menos desenvolvidos da ONU?", opts:["1990","2000","2008","2015"], a:2,
        exp:"✅ Correto: Em 2008, Cabo Verde foi 'graduado' pelo PNUD, saindo da lista de países menos desenvolvidos.\n❌ 1990 e 2000 — ainda estava na lista nessas datas.\n❌ 2015 — a graduação já tinha ocorrido 7 anos antes." },
      { q:"Qual foi o primeiro Presidente eleito em regime multipartidário?", opts:["Carlos Veiga","António Mascarenhas Monteiro","Jorge Carlos Fonseca","Paulo Veiga"], a:1,
        exp:"✅ Correto: António Mascarenhas Monteiro ganhou as primeiras presidenciais multipartidárias em 1991.\n❌ Carlos Veiga foi Primeiro-Ministro, não Presidente.\n❌ Jorge Carlos Fonseca foi Presidente de 2011 a 2021.\n❌ Paulo Veiga não é uma figura política reconhecida de Cabo Verde." },
      { q:"Qual é o sistema eleitoral para as legislativas?", opts:["Maioritário uninominal","Proporcional por listas","Misto","Dois turnos"], a:1,
        exp:"✅ Correto: Sistema proporcional de listas por círculos eleitorais correspondentes às ilhas.\n❌ O sistema maioritário uninominal usa círculos de um só deputado — não é o caso.\n❌ O sistema misto combina os dois — Cabo Verde usa só o proporcional.\n❌ Dois turnos é um sistema presidencial francês — não se aplica às legislativas cabo-verdianas." },
      { q:"Qual partido nunca governou Cabo Verde?", opts:["PAICV","MpD","UCID","Nenhum — todos governaram"], a:2,
        exp:"✅ Correto: A UCID (União Cabo-verdiana Independente e Democrática) nunca liderou um governo.\n❌ O PAICV governou de 1975 a 1991 e de 2001 a 2016.\n❌ O MpD governou de 1991 a 2001 e desde 2016.\n❌ A opção 'todos governaram' está errada porque a UCID nunca governou." },
      { q:"Quantos partidos têm assento na Assembleia Nacional em 2026?", opts:["1","2","3","4 ou mais"], a:2,
        exp:"✅ Correto: Normalmente 3 partidos têm assento: MpD, PAICV e UCID, sendo o bipartidarismo MpD/PAICV dominante.\n❌ 1 partido seria partido único — já não é o caso desde 1991.\n❌ 2 partidos subestima — a UCID tem tido representação parlamentar.\n❌ 4 ou mais — a fragmentação partidar cabo-verdiana não atingiu esse nível parlamentar consistente." },
    ]
  },
  {
    id:4, title:"Economia & Desenvolvimento", icon:"📈",
    intro:"Um país sem recursos naturais que se tornou numa história de sucesso. A economia cabo-verdiana é um milagre de resiliência, criatividade e laços com a diáspora. Vamos explorar os seus pilares!",
    questions:[
      { q:"Qual é o principal setor da economia cabo-verdiana?", opts:["Agricultura","Indústria","Serviços e Turismo","Pesca"], a:2,
        exp:"✅ Correto: Os serviços, especialmente o turismo, representam mais de 70% do PIB de Cabo Verde.\n❌ A agricultura é muito limitada pela seca e representa menos de 10% do PIB.\n❌ A indústria é quase inexistente — faltam matérias-primas e dimensão de mercado.\n❌ A pesca tem potencial mas está subdesenvolvida e não domina a economia." },
      { q:"Qual ilha recebe mais turistas?", opts:["Santiago","São Vicente","Sal","Brava"], a:2,
        exp:"✅ Correto: A ilha do Sal, com Santa Maria, é o destino mais visitado por turistas europeus.\n❌ Santiago é o centro político e cultural mas não o principal destino de turismo de praia.\n❌ São Vicente tem Mindelo e turismo cultural, mas menos volume de turistas que o Sal.\n❌ Brava é a ilha mais isolada e com menos turismo de todo o arquipélago." },
      { q:"As remessas da diáspora representam quanto do PIB?", opts:["Menos de 5%","Cerca de 10%","Mais de 20%","Mais de 40%"], a:2,
        exp:"✅ Correto: As remessas representam mais de 20% do PIB, sendo vitais para a economia e as famílias.\n❌ Menos de 5% subestima enormemente a importância da diáspora.\n❌ Cerca de 10% também está aquém — o impacto real é muito maior.\n❌ Mais de 40% seria exagerado — esse nível é típico de países como o Lesoto ou Tajiquistão." },
      { q:"Qual é o principal parceiro comercial de Cabo Verde?", opts:["EUA","Angola","Espanha","Portugal"], a:3,
        exp:"✅ Correto: Portugal é historicamente o principal parceiro comercial e destino de exportações.\n❌ Os EUA são importantes para a diáspora mas não o principal parceiro comercial.\n❌ Angola é um país lusófono mas não o maior parceiro de Cabo Verde.\n❌ Espanha (Canárias) tem ligações mas não supera Portugal." },
      { q:"Que recurso natural limitado é crítico para Cabo Verde?", opts:["Petróleo","Água doce","Minerais","Madeira"], a:1,
        exp:"✅ Correto: A escassez de água doce é um dos maiores desafios — a maioria vem de dessalinização.\n❌ Não existe petróleo descoberto em Cabo Verde.\n❌ Minerais exploráveis são inexistentes em quantidade relevante.\n❌ Madeira é escassa dado o clima árido, mas não é o recurso mais crítico." },
      { q:"Cabo Verde tem apostado muito em que tipo de energia renovável?", opts:["Solar e eólica","Hidroelétrica","Nuclear","Biomassa"], a:0,
        exp:"✅ Correto: Cabo Verde tem das maiores percentagens de renovável em África, com grande aposta em eólica e solar, visando 100% renovável até 2030.\n❌ Hidroelétrica exige rios com caudal — Cabo Verde tem rios torrenciais, inadequados.\n❌ Nuclear está fora de questão para um país desta dimensão e recursos.\n❌ Biomassa é usada marginalmente mas não é a principal aposta." },
      { q:"Cabo Verde tem uma parceria especial com que bloco?", opts:["G7","União Europeia","BRICS","Banco Africano de Desenvolvimento apenas"], a:1,
        exp:"✅ Correto: Cabo Verde tem parceria especial com a União Europeia desde 2007, facilitando comércio e cooperação.\n❌ O G7 é um clube de grandes economias — Cabo Verde não é membro.\n❌ O BRICS é um grupo de economias emergentes — Cabo Verde não pertence.\n❌ O BAD apoia Cabo Verde financeiramente mas não é uma 'parceria especial'." },
      { q:"Qual é a principal razão pela qual a pesca não está plenamente desenvolvida?", opts:["Falta de mar","Excesso de regulação","Falta de capacidade tecnológica e financiamento","Proibição internacional"], a:2,
        exp:"✅ Correto: Falta de infraestrutura, tecnologia e capital para explorar a vasta ZEE de 734 000 km².\n❌ Cabo Verde tem 734 000 km² de ZEE — o mar não é o problema.\n❌ O excesso de regulação não é a queixa principal do setor.\n❌ Não existe proibição internacional — Cabo Verde tem plenos direitos sobre a sua ZEE." },
      { q:"Qual é o maior desafio económico da juventude cabo-verdiana?", opts:["Inflação","Desemprego","Falta de educação","Dívida externa"], a:1,
        exp:"✅ Correto: O desemprego jovem ultrapassa frequentemente os 25-30%, levando muitos a emigrar.\n❌ A inflação afeta todos, mas o desemprego jovem é o problema específico mais crítico.\n❌ A taxa de alfabetização é superior a 87% — falta de educação não é o problema central.\n❌ A dívida externa é um problema macroeconómico, mas não o que afeta diretamente os jovens no dia a dia." },
      { q:"O que é o 'Rabidante' em Cabo Verde?", opts:["Um músico ambulante","Um comerciante informal entre ilhas e continente","Um pescador","Um artesão"], a:1,
        exp:"✅ Correto: O Rabidante faz comércio informal entre países africanos da região e Cabo Verde, figura chave na economia informal.\n❌ Músico ambulante não tem relação com o termo.\n❌ Pescador tem o seu próprio nome em crioulo.\n❌ Artesão também não corresponde ao significado." },
      { q:"Qual é o papel estratégico de Cabo Verde na globalização?", opts:["Produtor de petróleo","Hub atlântico entre África, Europa e Américas","Centro financeiro offshore","Produtor agrícola regional"], a:1,
        exp:"✅ Correto: A posição geográfica central no Atlântico torna Cabo Verde potencial hub marítimo e logístico.\n❌ Não há petróleo confirmado em Cabo Verde.\n❌ Centro financeiro offshore não é o papel estratégico promovido pelo governo.\n❌ Produtor agrícola é impossível à escala regional dado o clima." },
      { q:"Qual é o impacto do turismo na economia em 2026?", opts:["Negligenciável","Crescente mas pequeno","Dominante — mais de 25% do PIB direto e indireto","Decrescente desde 2020"], a:2,
        exp:"✅ Correto: O turismo domina a economia, representando direta e indiretamente mais de 25% do PIB após a recuperação pós-COVID.\n❌ Negligenciável contradiz todos os dados económicos disponíveis.\n❌ 'Crescente mas pequeno' subestima muito a importância real.\n❌ Decrescente desde 2020 — o turismo recuperou fortemente em 2022-2026." },
      { q:"Qual é a principal vulnerabilidade da segurança alimentar cabo-verdiana?", opts:["Excesso de produção","Importação de mais de 80% dos alimentos","Falta de mercados","Pesticidas"], a:1,
        exp:"✅ Correto: Cabo Verde importa mais de 80% dos alimentos, tornando-o extremamente vulnerável a preços e crises internacionais.\n❌ Excesso de produção é impossível — a agricultura local é muito limitada.\n❌ Falta de mercados não é o problema — o problema é a dependência de importações.\n❌ Pesticidas não são a questão central da segurança alimentar." },
      { q:"O que é a 'Economia Azul' para Cabo Verde?", opts:["Exportação de água","Aproveitamento sustentável dos oceanos","Pesca predatória","Turismo de cruzeiros apenas"], a:1,
        exp:"✅ Correto: A Economia Azul engloba pesca sustentável, turismo náutico, energia das ondas e logística marítima.\n❌ Exportação de água é o oposto — Cabo Verde importa e dessaliniza água.\n❌ Pesca predatória seria insustentável e ilegal.\n❌ Turismo de cruzeiros é apenas uma parte — a Economia Azul é muito mais abrangente." },
      { q:"Qual é a meta energética de Cabo Verde para 2030?", opts:["30% renovável","50% renovável","75% renovável","100% renovável"], a:3,
        exp:"✅ Correto: Cabo Verde tem a ambição de atingir 100% de energia renovável até 2030, aproveitando sol e vento.\n❌ 30%, 50% e 75% são metas intermédias — a ambição declarada pelo governo é os 100% renováveis." },
    ]
  },
  {
    id:5, title:"Sociedade & Etnias", icon:"👥",
    intro:"Cabo Verde é um caldeirão de humanidades — europeus, africanos e o mundo em trânsito que aqui ficou. O povo cabo-verdiano inventou uma identidade única, a de ser crioulo. Vamos conhecê-la!",
    questions:[
      { q:"Qual é o conceito identitário central da cultura cabo-verdiana?", opts:["Africanidade","Lusofonia","Crioulidade","Insularidade"], a:2,
        exp:"✅ Correto: A Crioulidade descreve a síntese cultural única entre o africano e o europeu que define Cabo Verde.\n❌ Africanidade é uma parte da identidade, mas não capta a dimensão europeia e a síntese crioula.\n❌ Lusofonia é a ligação ao mundo lusófono — mais ampla do que a identidade específica cabo-verdiana.\n❌ Insularidade descreve a condição geográfica, não a identidade cultural." },
      { q:"Qual é a língua materna da maioria dos cabo-verdianos?", opts:["Português","Crioulo (Kriolu)","Francês","Inglês"], a:1,
        exp:"✅ Correto: O Crioulo (Kriolu) de base portuguesa é a língua materna de quase todos os cabo-verdianos.\n❌ O Português é a língua oficial mas não a materna — é aprendida formalmente na escola.\n❌ O Francês não tem expressão em Cabo Verde.\n❌ O Inglês é língua estrangeira aprendida, não materna." },
      { q:"Quantos cabo-verdianos vivem na diáspora comparados com os residentes?", opts:["Menos","Igual","O dobro","Ligeiramente mais"], a:2,
        exp:"✅ Correto: Estima-se que mais de 1 milhão vivam na diáspora, o dobro dos ~550 000 residentes nas ilhas.\n❌ Menos estaria errado — a diáspora é historicamente muito maior que a população residente.\n❌ Igual subestima a dimensão da emigração histórica.\n❌ Ligeiramente mais também subestima — é claramente o dobro." },
      { q:"Qual país tem a maior comunidade cabo-verdiana na diáspora?", opts:["Portugal","EUA","França","Holanda"], a:1,
        exp:"✅ Correto: Os EUA, especialmente Massachusetts (New Bedford, Boston), têm a maior comunidade, com emigração desde o século XIX.\n❌ Portugal tem uma grande comunidade mas histórica e numericamente os EUA lideram.\n❌ França tem comunidades sobretudo de emigrantes recentes.\n❌ Holanda (Roterdão) tem uma comunidade significativa mas menor que os EUA." },
      { q:"O que é a 'Morabeza'?", opts:["Um prato típico","Uma dança","A hospitalidade e afabilidade cabo-verdiana","Um instrumento musical"], a:2,
        exp:"✅ Correto: A Morabeza é a famosa hospitalidade e afabilidade natural dos cabo-verdianos — um dos traços mais celebrados.\n❌ Prato típico — não tem relação com o conceito.\n❌ Dança — confunde com o Funaná ou Batuque.\n❌ Instrumento musical — não existe nenhum instrumento com esse nome." },
      { q:"O que é a 'Sodade' no contexto cabo-verdiano?", opts:["Uma festa","Um prato","O sentimento de saudade ligado à emigração","Uma dança"], a:2,
        exp:"✅ Correto: A Sodade (saudade em crioulo) é o sentimento central da identidade cabo-verdiana, ligado à distância e à emigração.\n❌ Festa, prato e dança são confusões com outros elementos da cultura cabo-verdiana." },
      { q:"Qual grupo africano contribuiu mais para a cultura de Santiago?", opts:["Mandinga","Wolof","Balanta e Pepel","Fula"], a:2,
        exp:"✅ Correto: Os grupos da Guiné-Bissau — Balanta, Pepel e Mandinca — foram trazidos como escravos para Santiago.\n❌ Os Mandinga vieram em menor número para Santiago.\n❌ Os Wolof são predominantemente do Senegal, com menor influência direta em Cabo Verde.\n❌ Os Fula têm presença mas não dominam a herança cultural de Santiago." },
      { q:"Qual é a taxa de alfabetização de Cabo Verde?", opts:["Abaixo de 70%","Entre 70-80%","Acima de 85%","100%"], a:2,
        exp:"✅ Correto: Superior a 87%, uma das mais altas de África, fruto do forte investimento em educação.\n❌ Abaixo de 70% subestima gravemente o nível educativo de Cabo Verde.\n❌ 70-80% também está abaixo do real.\n❌ 100% seria universal — ainda existem analfabetos, sobretudo nas gerações mais velhas." },
      { q:"O que é a 'Tabanka'?", opts:["Um prato","Uma festa comunitária de origem africana em Santiago","Um tipo de música","Uma dança de corte"], a:1,
        exp:"✅ Correto: A Tabanka é uma irmandade e festividade de origem africana em Santiago, reconhecida como Património Imaterial Nacional.\n❌ Prato — não tem relação.\n❌ Tipo de música — confunde com Funaná ou Batuque.\n❌ Dança de corte — não corresponde à natureza comunitária da Tabanka." },
      { q:"Qual é o papel histórico da mulher cabo-verdiana?", opts:["Sempre secundário","Central — pilar da família durante a emigração masculina","Igual ao homem desde sempre","Definido pela religião católica"], a:1,
        exp:"✅ Correto: Com a emigração masculina constante, a mulher tornou-se o pilar da família e da sociedade cabo-verdiana.\n❌ Sempre secundário nega a realidade histórica das mulheres como chefes de família.\n❌ Igual ao homem desde sempre romantiza — a igualdade formal é recente.\n❌ Definido pela religião católica ignora a dimensão socioeconómica central." },
      { q:"Qual é a língua oficial de Cabo Verde?", opts:["Crioulo","Português","Ambas são cooficiais","Francês"], a:1,
        exp:"✅ Correto: O Português é a única língua oficial, embora o Crioulo seja a língua materna.\n❌ O Crioulo é a língua do coração mas não tem estatuto oficial, apesar do debate sobre cooficialidade.\n❌ Ambas não — a cooficialidade do Crioulo ainda não foi aprovada em 2026.\n❌ O Francês não tem qualquer estatuto em Cabo Verde." },
      { q:"Qual é a população aproximada de Cabo Verde em 2026?", opts:["200 000","350 000","560 000","1 000 000"], a:2,
        exp:"✅ Correto: Cabo Verde tem aproximadamente 560 000 a 580 000 habitantes residentes em 2026.\n❌ 200 000 e 350 000 subestimam muito a população real.\n❌ 1 000 000 é o número da diáspora — a população residente nas ilhas é cerca de metade." },
      { q:"Qual ilha preserva mais as tradições culturais africanas?", opts:["Sal","São Vicente","Santiago","Fogo"], a:2,
        exp:"✅ Correto: Santiago preserva mais as raízes africanas, com o Batuque, Tabanka e o Crioulo do Sotavento mais africanizado.\n❌ Sal é dominada pelo turismo e tem fraca tradição cultural própria preservada.\n❌ São Vicente é mais europeizada, com forte influência portuguesa e inglesa pelo porto.\n❌ Fogo tem tradições fortes mas menos marcadamente africanas que Santiago." },
      { q:"O que é o 'Djunta Mon'?", opts:["Um prato de festa","A solidariedade e entreajuda comunitária","Um tipo de música","Uma festa de ilha"], a:1,
        exp:"✅ Correto: 'Djunta Mon' (juntar mãos) é o conceito de solidariedade coletiva que define as comunidades cabo-verdianas.\n❌ Prato de festa, tipo de música e festa de ilha são confusões com outros elementos da cultura." },
      { q:"Qual é a esperança média de vida em Cabo Verde em 2026?", opts:["Menos de 60 anos","60-65 anos","72-76 anos","Mais de 80 anos"], a:2,
        exp:"✅ Correto: A esperança de vida ronda os 73-76 anos, acima da média africana, refletindo progressos em saúde.\n❌ Menos de 60 anos seria uma esperança de vida muito baixa — típica de países em conflito.\n❌ 60-65 anos também subestima os progressos de Cabo Verde.\n❌ Mais de 80 anos é típico de países nórdicos — Cabo Verde ainda não atingiu esse nível." },
    ]
  },
  {
    id:6, title:"Religião & Tradições", icon:"✝️",
    intro:"A fé e a festa misturam-se em Cabo Verde de formas únicas. O catolicismo convive com tradições africanas, e as festas populares são momentos de identidade coletiva. Conheces os rituais das ilhas?",
    questions:[
      { q:"Qual é a religião predominante em Cabo Verde?", opts:["Islão","Catolicismo","Protestantismo","Animismo"], a:1,
        exp:"✅ Correto: O Catolicismo é a religião dominante, professado por cerca de 77% da população.\n❌ O Islão representa menos de 2% — principalmente imigrantes africanos.\n❌ O Protestantismo tem crescido (Nazarenos, Adventistas) mas é minoritário.\n❌ O Animismo puro é residual — misturado com o catolicismo no sincretismo." },
      { q:"O Carnaval de que cidade é o mais famoso?", opts:["Praia","São Filipe","Mindelo","Assomada"], a:2,
        exp:"✅ Correto: O Carnaval de Mindelo, em São Vicente, é o mais famoso, com comparação ao de Veneza e Rio.\n❌ A Praia tem carnaval mas não tem o mesmo prestígio que Mindelo.\n❌ São Filipe tem as suas festas, sobretudo em honra de São Filipe em maio.\n❌ Assomada é uma cidade do interior de Santiago sem carnaval de destaque." },
      { q:"O que é o 'Batuque'?", opts:["Instrumento de sopro","Dança e música ritual de origem africana","Prato típico","Cerimónia católica"], a:1,
        exp:"✅ Correto: O Batuque é uma dança e prática musical de Santiago de origem africana, praticada por mulheres.\n❌ Instrumento de sopro não corresponde — o Batuque usa percussão corporal.\n❌ Prato típico não tem relação.\n❌ Cerimónia católica — o Batuque tem raízes africanas, não católicas." },
      { q:"A Igreja de Nossa Senhora do Rosário, em Cidade Velha, tem que importância?", opts:["É a maior igreja de África","É a primeira igreja europeia construída nos trópicos","É a sede do bispado","É do século XIX"], a:1,
        exp:"✅ Correto: Construída no século XV, é a mais antiga igreja europeia nos trópicos.\n❌ Não é a maior de África — é pequena, mas a mais antiga nos trópicos.\n❌ A sede do bispado está na Praia, não em Cidade Velha.\n❌ Do século XIX estaria errado — é do século XV." },
      { q:"Qual é a percentagem de muçulmanos em Cabo Verde?", opts:["Menos de 2%","5-10%","15-20%","Mais de 25%"], a:0,
        exp:"✅ Correto: O Islão representa menos de 2%, principalmente entre imigrantes da África Ocidental.\n❌ 5-10% sobreestima muito a presença islâmica em Cabo Verde.\n❌ 15-20% e mais de 25% são valores completamente errados para Cabo Verde." },
      { q:"O que é a 'Kolá San Jon'?", opts:["Prato de festa","Dança ritual afro-descendente","Tipo de música","Procissão marítima"], a:1,
        exp:"✅ Correto: A Kolá San Jon é uma dança ritual de origem africana celebrada em Santo Antão e São Vicente, ligada à festa de São João.\n❌ Prato de festa não tem relação.\n❌ Tipo de música — a Kolá San Jon é sobretudo dança e ritual.\n❌ Procissão marítima não corresponde à sua natureza terrestre e comunitária." },
      { q:"O que é a 'Festa da Bandeira'?", opts:["Celebração da independência","Festa de irmandades religiosas afro-cabo-verdianas","Carnaval de verão","Festival de música"], a:1,
        exp:"✅ Correto: A Festa da Bandeira é uma manifestação das irmandades (como a Tabanka) em Santiago, celebrando santos padroeiros.\n❌ A independência celebra-se no 5 de julho, não com a Festa da Bandeira.\n❌ Carnaval de verão e festival de música não correspondem à natureza religiosa-comunitária da festa." },
      { q:"O catolicismo em Cabo Verde mistura-se com tradições africanas — fenómeno chamado quê?", opts:["Sincretismo religioso","Aculturação","Laicismo","Evangelismo"], a:0,
        exp:"✅ Correto: O sincretismo religioso descreve a coexistência e mistura de práticas católicas e africanas.\n❌ Aculturação é um processo mais geral de adoção de outra cultura, não específico à religião.\n❌ Laicismo é a separação entre religião e Estado — o oposto de sincretismo.\n❌ Evangelismo é um movimento cristão que rejeita precisamente o sincretismo." },
      { q:"O que é a 'Procissão do Senhor dos Passos'?", opts:["Uma festa junina","Uma procissão da Páscoa muito seguida em Santiago","Um ritual fúnebre","Uma corrida ritual"], a:1,
        exp:"✅ Correto: É uma das mais emocionantes celebrações religiosas de Santiago, na Quaresma/Páscoa, de grande devoção popular.\n❌ Festa junina é uma tradição brasileira, não cabo-verdiana.\n❌ Ritual fúnebre — é uma procissão de devoção, não um funeral.\n❌ Corrida ritual não tem qualquer relação com esta procissão." },
      { q:"O que é a 'Finaçom'?", opts:["Cerimónia fúnebre","Género musical melancólico de São Nicolau","Dança de Boa Vista","Festival de artes"], a:1,
        exp:"✅ Correto: A Finaçom é um género musical de São Nicolau, melancólico e poético, ligado ao mar e à saudade.\n❌ Cerimónia fúnebre — a Finaçom é música, não um ritual.\n❌ Dança de Boa Vista — a Finaçom é de São Nicolau e é cantada, não dançada.\n❌ Festival de artes — é um género musical específico, não um evento." },
      { q:"Qual santo é especialmente venerado na ilha do Fogo?", opts:["Santo António","São Filipe","São Pedro","Nossa Senhora da Graça"], a:1,
        exp:"✅ Correto: São Filipe, padroeiro da ilha e cidade principal, é celebrado em maio com festividades.\n❌ Santo António é popular em Portugal e no Barlavento, não padroeiro do Fogo.\n❌ São Pedro é padroeiro dos pescadores, celebrado em várias ilhas mas não especificamente no Fogo.\n❌ Nossa Senhora da Graça tem capelas em Cabo Verde mas não é o padroeiro do Fogo." },
      { q:"O Natal chama-se como em Crioulo cabo-verdiano?", opts:["Festa Grande","Natal","Natalidade","Krismas"], a:3,
        exp:"✅ Correto: 'Krismas' — palavra derivada do inglês 'Christmas', refletindo as diversas influências culturais.\n❌ Festa Grande é uma expressão coloquial para qualquer festa grande, não especificamente o Natal.\n❌ 'Natal' é a palavra portuguesa — em crioulo usa-se 'Krismas'.\n❌ 'Natalidade' é uma palavra demográfica, sem relação com a festa." },
      { q:"Em que mês se celebra o Dia da Independência de Cabo Verde?", opts:["Janeiro","Março","Julho","Setembro"], a:2,
        exp:"✅ Correto: O 5 de julho é o Dia da Independência, com festas e eventos culturais em todo o arquipélago.\n❌ Janeiro, março e setembro não têm este significado nacional." },
      { q:"Que religião tem crescido mais em Cabo Verde nas últimas décadas?", opts:["Islão","Catolicismo","Protestantismo (Nazarenos, Adventistas)","Budismo"], a:2,
        exp:"✅ Correto: O Protestantismo, especialmente os Nazarenos e Adventistas, tem crescido significativamente.\n❌ O Islão permanece muito minoritário.\n❌ O Catolicismo tem vindo a perder percentagem, não a crescer.\n❌ O Budismo tem presença mínima, ligada a imigrantes asiáticos." },
      { q:"O sincretismo afro-católico é mais forte em que ilha?", opts:["Sal","São Vicente","Santiago","Fogo"], a:2,
        exp:"✅ Correto: Santiago tem o sincretismo mais marcado, com a Tabanka, o Batuque e as irmandades afro-cabo-verdianas.\n❌ Sal é dominada pelo turismo e tem fraca expressão de sincretismo.\n❌ São Vicente é mais ocidentalizada e europeizada culturalmente.\n❌ Fogo tem tradições próprias mas o sincretismo é menos intenso do que em Santiago." },
    ]
  },
  {
    id:7, title:"Música & Artes", icon:"🎵",
    intro:"Aqui está o meu coração! A música de Cabo Verde é uma das mais belas do mundo. Da Morna ao Funaná, do Batuque ao Coladeira — um arquipélago que canta a sua alma ao mundo. Estejam prontos para sentir!",
    questions:[
      { q:"Qual é o género musical mais emblemático de Cabo Verde?", opts:["Funky","Morna","Reggae","Kizomba"], a:1,
        exp:"✅ Correto: A Morna é o género mais icónico — uma canção melancólica e poética que exprime a sodade.\n❌ Funky e Reggae são géneros internacionais sem origem cabo-verdiana.\n❌ A Kizomba é originária de Angola, não de Cabo Verde." },
      { q:"Quem é 'a Diva dos Pés Descalços'?", opts:["Lura","Nancy Vieira","Cesária Évora","Mayra Andrade"], a:2,
        exp:"✅ Correto: Cesária Évora (1941-2011), de Mindelo, ficou famosa mundialmente pela sua voz e pela Morna.\n❌ Lura e Mayra Andrade são artistas importantes da nova geração, não a 'Diva dos Pés Descalços'.\n❌ Nancy Vieira é cantora cabo-verdiana, mas este apelido pertence a Cesária." },
      { q:"A Morna foi inscrita na UNESCO em que ano?", opts:["2010","2015","2019","2022"], a:2,
        exp:"✅ Correto: A Morna foi inscrita como Património Cultural Imaterial da Humanidade em dezembro de 2019.\n❌ 2010 e 2015 são datas erradas — a candidatura ainda estava a ser preparada.\n❌ 2022 — a inscrição já tinha acontecido 3 anos antes." },
      { q:"O Funaná tem origem em que ilha?", opts:["São Vicente","Fogo","Santiago","Santo Antão"], a:2,
        exp:"✅ Correto: O Funaná é de origem rural de Santiago, de raiz africana, proibido durante o colonialismo.\n❌ São Vicente é mais associado à Morna e à Coladeira.\n❌ Fogo tem tradições musicais próprias mas não o Funaná.\n❌ Santo Antão tem a sua música de romaria e folclore mas não o Funaná." },
      { q:"Quais são os instrumentos centrais do Funaná?", opts:["Violino","Rabeca e ferrinhos","Gaita e ferrinho","Piano"], a:2,
        exp:"✅ Correto: A gaita (acordeão diatónico) e o ferrinho (barra de metal percutida) são os instrumentos centrais.\n❌ O violino não é usado no Funaná tradicional.\n❌ A rabeca e ferrinhos — confunde com a rabeca usada noutras tradições.\n❌ O piano é um instrumento de sala de concertos, alheio ao Funaná." },
      { q:"Quem é conhecido como 'o rei do Funaná'?", opts:["Bana","Bulimundo","Ferro Gaita","Nha Bibinha Cabral"], a:2,
        exp:"✅ Correto: Ferro Gaita (Luís Morais) é o 'Rei do Funaná', fundamental para a popularização do género.\n❌ Bana era um intérprete da Morna e Coladeira, não do Funaná.\n❌ Bulimundo foi importante na modernização do Funaná mas não tem o título de 'rei'.\n❌ Nha Bibinha Cabral era cantora de Santiago mas não associada ao Funaná." },
      { q:"O que é a 'Coladeira'?", opts:["Uma dança de roda","Um género musical animado e rítmico","Um prato típico","Um instrumento de corda"], a:1,
        exp:"✅ Correto: A Coladeira é mais animada e festiva que a Morna, com letras frequentemente bem-humoradas.\n❌ Dança de roda — a Coladeira é um género musical, não apenas uma dança.\n❌ Prato típico não tem relação com este género.\n❌ Instrumento de corda — confunde com outros termos." },
      { q:"Quem compôs a famosa Morna 'Sodade'?", opts:["Cesária Évora","B. Leza","Armando Zeferino Soares","Eugénio Tavares"], a:2,
        exp:"✅ Correto: 'Sodade' foi composta por Armando Zeferino Soares, imortalizada por Cesária Évora.\n❌ Cesária Évora interpretou-a mas não a compôs.\n❌ B. Leza compôs muitas mornas mas não esta.\n❌ Eugénio Tavares foi um grande compositor de mornas, mas não compôs 'Sodade'." },
      { q:"Eugénio Tavares é famoso por quê?", opts:["Por ser presidente","Por compor mornas e ser poeta em Crioulo da Brava","Por fundar o PAIGC","Por ser pintor"], a:1,
        exp:"✅ Correto: Eugénio Tavares (1867-1930), da Brava, foi um dos maiores poetas e compositores de Mornas em Crioulo.\n❌ Nunca foi presidente de nada politicamente.\n❌ O PAIGC foi fundado por Amílcar Cabral, décadas depois da morte de Tavares.\n❌ Não foi pintor — foi poeta, compositor e jornalista." },
      { q:"Qual é o principal festival de música de Cabo Verde?", opts:["Festival de Praia","Baia das Gatas","Mindelo Jazz","Sal Music Fest"], a:1,
        exp:"✅ Correto: O Festival Baia das Gatas, em São Vicente, é o mais emblemático, realizado anualmente na praia.\n❌ Festival de Praia não é um nome de festival reconhecido.\n❌ Mindelo Jazz existe mas não tem a dimensão do Baia das Gatas.\n❌ Sal Music Fest não é um festival estabelecido de referência." },
      { q:"Qual artista da nova geração é internacionalmente mais conhecida?", opts:["Lura","Mayra Andrade","Elida Almeida","Todas têm projeção internacional"], a:3,
        exp:"✅ Correto: Lura, Mayra Andrade e Elida Almeida são as três vozes femininas mais internacionais da nova geração.\n❌ Escolher apenas uma seria injusto — as três têm carreiras internacionais sólidas e reconhecidas." },
      { q:"O que é o 'Batuque' musicalmente?", opts:["Música de cordas","Percussão e canto coral de mulheres de origem africana","Música de câmara","Jazz cabo-verdiano"], a:1,
        exp:"✅ Correto: O Batuque é percussão corporal e canto coletivo praticado por mulheres em Santiago.\n❌ Música de cordas não corresponde — não usa instrumentos de corda.\n❌ Música de câmara é clássica europeia — nada a ver.\n❌ Jazz cabo-verdiano refere-se a fusões modernas, não ao Batuque." },
      { q:"Qual pintor cabo-verdiano é dos mais reconhecidos internacionalmente?", opts:["Kiki Lima","Tchalé Figueira","Manuel Lopes","Leão Lopes"], a:1,
        exp:"✅ Correto: Tchalé Figueira é o artista plástico cabo-verdiano mais internacionalmente reconhecido, com obra colorida e identitária.\n❌ Kiki Lima é um artista local com menos projeção internacional.\n❌ Manuel Lopes foi um escritor, não um pintor.\n❌ Leão Lopes é um artista total (pintor, cineasta) com projeção mas Tchalé é o mais globalmente reconhecido." },
      { q:"Bana, uma das maiores vozes da Morna, era de que ilha?", opts:["Santiago","Brava","São Vicente","Santo Antão"], a:2,
        exp:"✅ Correto: Bana (Adriano Gonçalves) nasceu em São Vicente, contemporâneo de Cesária Évora.\n❌ Santiago e Brava têm as suas grandes vozes mas Bana era de São Vicente.\n❌ Santo Antão tem tradição musical própria mas Bana não era de lá." },
      { q:"Qual género urbano é popular entre os jovens cabo-verdianos em 2026?", opts:["Fado","Kuduro e Afrobeats","Classic rock","Samba"], a:1,
        exp:"✅ Correto: O Kuduro, Afrobeats e o Rap em Crioulo dominam o gosto dos jovens nas ilhas e na diáspora.\n❌ O Fado é português — apreciado mas não dominante entre os jovens.\n❌ O Classic rock não tem grande expressão entre a juventude cabo-verdiana.\n❌ A Samba é brasileira — com influência mas não dominante." },
    ]
  },
  {
    id:8, title:"Literatura & Língua", icon:"📚",
    intro:"Uma literatura que nasceu da colonização e se libertou com ela. Os escritores cabo-verdianos inventaram uma literatura crioula e lusófona que fala ao mundo sobre a seca, o mar e a saudade. Vamos ler juntos!",
    questions:[
      { q:"Qual foi a primeira grande revista literária de Cabo Verde?", opts:["Presença","Claridade","Vértice","Seara Nova"], a:1,
        exp:"✅ Correto: A revista 'Claridade' (1936) foi o marco fundador da literatura cabo-verdiana moderna.\n❌ Presença foi uma revista literária portuguesa do modernismo — sem relação direta com Cabo Verde.\n❌ Vértice e Seara Nova são publicações portuguesas." },
      { q:"Quem é considerado o maior poeta cabo-verdiano da sua geração?", opts:["Corsino Fortes","Jorge Barbosa","Onésimo Silveira","Ovídio Martins"], a:1,
        exp:"✅ Correto: Jorge Barbosa (1902-1971) é frequentemente considerado o maior poeta da geração Claridosa.\n❌ Corsino Fortes é um grande poeta mas de geração posterior.\n❌ Onésimo Silveira é um poeta e político, de geração mais jovem.\n❌ Ovídio Martins é importante mas não tem o estatuto de Barbosa nessa geração." },
      { q:"'Flagelados do Vento Leste' de Manuel Lopes é sobre quê?", opts:["A guerra colonial","A seca e fome em Santo Antão","A emigração para os EUA","A vida em Mindelo"], a:1,
        exp:"✅ Correto: O romance (1960) retrata a devastação da seca e da fome em Santo Antão.\n❌ A guerra colonial não é o tema — o romance é anterior à intensidade da guerra e foca-se na natureza.\n❌ A emigração para os EUA é o tema de outras obras.\n❌ A vida em Mindelo é mais associada a obras de São Vicente." },
      { q:"'Chiquinho' de Baltasar Lopes aborda que tema central?", opts:["A guerra","A emigração e a sodade","A independência","O colonialismo puro"], a:1,
        exp:"✅ Correto: 'Chiquinho' (1947), o primeiro romance cabo-verdiano, aborda a emigração, a saudade e a identidade crioula.\n❌ A guerra — o livro é de 1947 e não é sobre conflitos armados.\n❌ A independência — Cabo Verde só foi independente em 1975.\n❌ O colonialismo puro — é tratado de forma indireta, o foco é a identidade e a emigração." },
      { q:"O que é o ALUPEC?", opts:["Um partido político","O alfabeto oficial do Crioulo cabo-verdiano","Uma associação literária","Um jornal"], a:1,
        exp:"✅ Correto: O ALUPEC (Alfabeto Unificado para a Escrita do Cabo-verdiano) é o sistema de escrita oficial do Crioulo, aprovado em 1998.\n❌ Partido político — não tem qualquer relação com política.\n❌ Associação literária — é um sistema de escrita, não uma associação.\n❌ Jornal — o ALUPEC é um alfabeto, não uma publicação." },
      { q:"Qual é o dilema central da literatura Claridosa?", opts:["Comunismo vs capitalismo","Evasão (partir) vs Ficança (ficar)","Africano vs europeu","Português vs crioulo"], a:1,
        exp:"✅ Correto: O dilema entre a Evasão (desejo de partir) e a Ficança (desejo de ficar) é o grande drama existencial da Claridade.\n❌ Comunismo vs capitalismo não é o foco da literatura cabo-verdiana.\n❌ Africano vs europeu é uma tensão identitária mas não o dilema narrativo central.\n❌ Português vs crioulo é uma questão linguística, não o drama existencial principal." },
      { q:"Corsino Fortes é conhecido por que obra?", opts:["Pão & Fonema","Morabeza","Saudade infinita","Nação Crioula"], a:0,
        exp:"✅ Correto: 'Pão & Fonema' (1974) é a obra poética monumental de Corsino Fortes, das mais ambiciosas da literatura lusófona.\n❌ 'Morabeza' não é um título literário estabelecido.\n❌ 'Saudade infinita' não é uma obra de Corsino Fortes.\n❌ 'Nação Crioula' é um romance do angolano José Eduardo Agualusa." },
      { q:"O poema 'Gritarei Berrarei Matarei' de Ovídio Martins é sobre quê?", opts:["O amor","A recusa da emigração e amor às ilhas","A guerra colonial","A natureza"], a:1,
        exp:"✅ Correto: É uma declaração visceral de amor às ilhas e recusa da emigração — um hino da cabo-verdianidade.\n❌ O amor romântico não é o tema — é um amor pátrio e político.\n❌ A guerra colonial — o poema é sobre identidade e recusa de partir, não sobre conflito armado.\n❌ A natureza — é um poema existencial e político, não paisagístico." },
      { q:"Qual escritora cabo-verdiana é uma das mais importantes na contemporaneidade?", opts:["Vera Duarte","Dina Salústio","Orlanda Amarílis","Todas são fundamentais"], a:3,
        exp:"✅ Correto: Vera Duarte, Dina Salústio e Orlanda Amarílis são vozes femininas fundamentais da literatura cabo-verdiana contemporânea.\n❌ Escolher apenas uma seria injusto — as três têm obra própria e reconhecida." },
      { q:"Em que língua escreve a maioria dos escritores cabo-verdianos?", opts:["Francês","Inglês","Português","Crioulo"], a:2,
        exp:"✅ Correto: A grande maioria da literatura cabo-verdiana é escrita em Português, embora haja crescente literatura em Crioulo.\n❌ Francês e Inglês não têm tradição literária em Cabo Verde.\n❌ O Crioulo tem vindo a ganhar espaço mas o Português domina a produção literária." },
      { q:"Quem foi o primeiro a publicar um romance cabo-verdiano?", opts:["Jorge Barbosa","Baltasar Lopes","Manuel Lopes","António Aurélio Gonçalves"], a:1,
        exp:"✅ Correto: Baltasar Lopes da Silva publicou 'Chiquinho' em 1947, o primeiro romance cabo-verdiano.\n❌ Jorge Barbosa foi o grande poeta da Claridade, não romancista.\n❌ Manuel Lopes publicou 'Flagelados do Vento Leste' em 1960, depois de Baltasar.\n❌ António Aurélio Gonçalves escreveu novelas e contos, não romances." },
      { q:"Qual é a diferença entre o Crioulo de Barlavento e o de Sotavento?", opts:["São línguas completamente diferentes","São variantes com diferenças fonológicas e lexicais","São idênticos","Barlavento fala português e Sotavento Crioulo"], a:1,
        exp:"✅ Correto: São variantes com diferenças sonoras e de vocabulário — a de Sotavento é mais africanizada, a de Barlavento mais próxima do Português.\n❌ Não são línguas completamente diferentes — são variantes mutuamente inteligíveis.\n❌ Não são idênticos — há diferenças notórias entre, por exemplo, o Crioulo de Santiago e o de São Vicente.\n❌ Todas as ilhas falam Crioulo como língua materna." },
      { q:"Leão Lopes é conhecido como quê além de artista plástico?", opts:["Músico","Cineasta e escritor","Político","Desportista"], a:1,
        exp:"✅ Correto: Leão Lopes é pintor, escultor, cineasta e escritor — um artista total.\n❌ Músico não é a área principal de Leão Lopes.\n❌ Político — não é conhecido como figura política.\n❌ Desportista não tem relação com a sua obra." },
      { q:"O movimento literário Claridoso surgiu em que ilha?", opts:["Fogo","São Vicente","Santiago","Santo Antão"], a:1,
        exp:"✅ Correto: A Claridade nasceu em São Vicente (Mindelo), centro cultural e intelectual de Cabo Verde nos anos 30.\n❌ Fogo, Santiago e Santo Antão não foram o berço deste movimento literário." },
      { q:"Qual é o tema recorrente da grande literatura cabo-verdiana?", opts:["A prosperidade e riqueza","A seca, a emigração, o mar e a sodade","A conquista e a guerra","O amor tropical"], a:1,
        exp:"✅ Correto: A seca, a emigração forçada, o mar e a sodade são os temas centrais da literatura cabo-verdiana.\n❌ A prosperidade e riqueza são o oposto da condição histórica das ilhas retratada na literatura.\n❌ A conquista e guerra não são os temas dominantes.\n❌ O amor tropical existe mas não é o tema central definitório." },
    ]
  },
  {
    id:9, title:"Juventude & Diáspora", icon:"✈️",
    intro:"Mais de metade dos cabo-verdianos vive fora das ilhas. A diáspora é a maior exportação do país — e a juventude de hoje navega entre dois mundos. Vamos explorar esta geração em movimento!",
    questions:[
      { q:"Qual cidade dos EUA tem a maior comunidade cabo-verdiana?", opts:["Nova Iorque","Miami","Boston/New Bedford","Los Angeles"], a:2,
        exp:"✅ Correto: A área de Boston e New Bedford, em Massachusetts, é o coração histórico da diáspora nos EUA desde o século XIX.\n❌ Nova Iorque tem cabo-verdianos mas não é o centro histórico principal.\n❌ Miami tem muitos africanos mas não especialmente cabo-verdianos.\n❌ Los Angeles fica longe da costa leste onde a emigração cabo-verdiana se concentrou." },
      { q:"Qual é a percentagem aproximada de jovens desempregados em Cabo Verde?", opts:["5-10%","15-20%","25-35%","Mais de 50%"], a:2,
        exp:"✅ Correto: O desemprego jovem ultrapassa frequentemente os 25-30%.\n❌ 5-10% seria um nível europeu — muito abaixo da realidade cabo-verdiana.\n❌ 15-20% também subestima o problema real.\n❌ Mais de 50% seria um nível de crise extrema — a situação é grave mas não tão severa." },
      { q:"Qual cidade europeia tem a maior comunidade cabo-verdiana?", opts:["Paris","Amesterdão","Lisboa","Londres"], a:2,
        exp:"✅ Correto: Lisboa tem a maior comunidade cabo-verdiana da Europa, com bairros históricos como Cova da Moura.\n❌ Paris tem emigrantes cabo-verdianos mas não a maior comunidade europeia.\n❌ Amesterdão (Roterdão) tem uma comunidade significativa mas menor que Lisboa.\n❌ Londres tem muito menos cabo-verdianos que Lisboa." },
      { q:"O que é o 'Djunta Mon' na cultura cabo-verdiana?", opts:["Um prato de festa","A solidariedade e entreajuda comunitária","Um tipo de música","Uma festa de ilha"], a:1,
        exp:"✅ Correto: 'Djunta Mon' (juntar mãos) é o conceito de solidariedade e entreajuda coletiva cabo-verdiana.\n❌ Prato de festa, tipo de música e festa de ilha são confusões com outros elementos culturais." },
      { q:"Qual foi o impacto da pandemia de COVID-19 em Cabo Verde?", opts:["Pouco impacto","Grande impacto — turismo colapsou e desemprego disparou","Impacto positivo","Só afetou os mais velhos"], a:1,
        exp:"✅ Correto: A pandemia devastou o turismo, causou enorme desemprego jovem e acelerou a emigração.\n❌ Pouco impacto nega a realidade documentada — o PIB caiu dramaticamente em 2020.\n❌ Impacto positivo seria absurdo para uma economia tão dependente do turismo.\n❌ Só os mais velhos estão errados — foram os jovens trabalhadores do turismo os mais afetados." },
      { q:"O que é o 'brain drain' no contexto cabo-verdiano?", opts:["Crescimento intelectual","Fuga de jovens qualificados para o exterior","Importação de tecnologia","Programa de bolsas de estudo"], a:1,
        exp:"✅ Correto: O brain drain é a emigração de jovens qualificados que Cabo Verde forma mas que depois partem, levando o capital humano consigo.\n❌ Crescimento intelectual seria o oposto do problema.\n❌ Importação de tecnologia é diferente de emigração de talentos.\n❌ Programa de bolsas é uma solução, não o problema." },
      { q:"Qual é o principal sonho profissional dos jovens cabo-verdianos?", opts:["Ficar na pesca","Trabalhar no turismo localmente","Emigrar e ter uma carreira no estrangeiro","Trabalhar no Estado"], a:2,
        exp:"✅ Correto: Emigrar para estudar e trabalhar é o sonho de muitos jovens, dada a limitação do mercado local.\n❌ A pesca é vista como setor tradicional e não o aspiracional.\n❌ O turismo local emprega muitos mas é frequentemente visto como trampolim para emigrar.\n❌ Trabalhar no Estado é desejado por muitos mas não supera o sonho de emigrar entre os mais jovens." },
      { q:"O que é o Conselho das Comunidades?", opts:["Assembleia da Diáspora","Órgão que representa os emigrantes junto do Estado","Liga dos Emigrantes","Partido da diáspora"], a:1,
        exp:"✅ Correto: O Conselho das Comunidades é o órgão consultivo que representa os cabo-verdianos emigrados junto da Assembleia Nacional.\n❌ Assembleia da Diáspora — o nome correto é Conselho das Comunidades.\n❌ Liga dos Emigrantes não existe com esse nome.\n❌ Partido da diáspora — não é um partido, é um órgão consultivo." },
      { q:"Como se chama o comerciante informal que vai entre ilhas e continente?", opts:["Mercador","Rabidante","Regatão","Intermediário"], a:1,
        exp:"✅ Correto: O Rabidante é o comerciante informal que faz comércio entre Cabo Verde e outros países africanos.\n❌ Mercador e Intermediário são termos genéricos sem o significado cultural específico.\n❌ Regatão é um termo mais associado ao Brasil." },
      { q:"Qual famoso desportista representa Cabo Verde a nível internacional?", opts:["Ryan Mendes","Djaniny Semedo","Jamiro Monteiro","Todos os anteriores"], a:3,
        exp:"✅ Correto: Ryan Mendes, Djaniny Semedo e Jamiro Monteiro são entre os jogadores de futebol mais conhecidos da seleção cabo-verdiana.\n❌ Escolher só um seria injusto — todos representam Cabo Verde no futebol profissional europeu." },
      { q:"Qual é a principal rede social usada pelos jovens cabo-verdianos para manter contacto com a diáspora?", opts:["Facebook apenas","WhatsApp e Instagram","Twitter/X","LinkedIn"], a:1,
        exp:"✅ Correto: WhatsApp e Instagram são as plataformas dominantes entre os jovens cabo-verdianos em 2026.\n❌ Facebook é mais usado pela geração mais velha.\n❌ Twitter/X tem pouca penetração em Cabo Verde.\n❌ LinkedIn é profissional — não é o principal meio de contacto familiar e social." },
      { q:"Quantos cabo-verdianos se estima que vivam na diáspora em 2026?", opts:["100 000","500 000","Mais de 1 000 000","3 000 000"], a:2,
        exp:"✅ Correto: Estima-se que mais de 1 000 000 de cabo-verdianos vivam fora das ilhas, o dobro da população residente.\n❌ 100 000 subestima gravemente — seria inferior à população de algumas ilhas.\n❌ 500 000 ainda está abaixo das estimativas reais.\n❌ 3 000 000 seria exagerado." },
      { q:"Qual bairro de Lisboa é historicamente associado à comunidade cabo-verdiana?", opts:["Belém","Cova da Moura","Alfama","Bairro Alto"], a:1,
        exp:"✅ Correto: A Cova da Moura, na Amadora (Grande Lisboa), é o bairro mais associado à comunidade cabo-verdiana em Portugal.\n❌ Belém é turístico e histórico — sem associação à diáspora cabo-verdiana.\n❌ Alfama é o bairro do fado, não da diáspora africana.\n❌ O Bairro Alto é boémio e histórico, sem relação direta com a comunidade cabo-verdiana." },
      { q:"Qual é a principal causa da emigração dos jovens cabo-verdianos em 2026?", opts:["Aventura","Conflito armado","Falta de oportunidades económicas","Razões políticas"], a:2,
        exp:"✅ Correto: A falta de oportunidades económicas e o desemprego jovem são as principais causas da emigração.\n❌ Aventura pode ser um motivo secundário mas não é a causa estrutural.\n❌ Cabo Verde é um país em paz — não há conflito armado.\n❌ Razões políticas não são relevantes num país democrático e estável." },
      { q:"Qual é o papel das mulheres na diáspora cabo-verdiana?", opts:["Sempre dependentes dos maridos","Frequentemente chefes de família e sustento económico","Apenas domésticas","Sem influência económica"], a:1,
        exp:"✅ Correto: As mulheres da diáspora são frequentemente chefes de família, enviando remessas e sustentando as famílias nas ilhas.\n❌ Dependentes dos maridos contradiz a realidade histórica — a mulher cabo-verdiana é pilar da família.\n❌ Apenas domésticas subestima o papel económico e laboral das mulheres emigradas.\n❌ Sem influência económica é o oposto da realidade documentada." },
    ]
  },
  {
    id:10, title:"Desafios do Futuro", icon:"🔭",
    intro:"Um pequeno arquipélago com uma visão grande. Cabo Verde enfrenta desafios enormes — climáticos, económicos, sociais — mas também tem recursos únicos: a sua gente, a sua posição e a sua resiliência. Que futuro espera as ilhas em 2026 e além?",
    questions:[
      { q:"Qual é a maior ameaça climática para Cabo Verde?", opts:["Furacões intensos","Subida do nível do mar e desertificação","Chuvas excessivas","Vulcões submarinos"], a:1,
        exp:"✅ Correto: A subida do nível do mar ameaça as zonas costeiras e a desertificação ameaça a escassa agricultura.\n❌ Furacões — Cabo Verde está fora da principal zona de furacões do Atlântico.\n❌ Chuvas excessivas é o oposto — a seca é o problema crónico.\n❌ Vulcões submarinos não são uma ameaça climática principal." },
      { q:"Qual meta energética tem Cabo Verde para 2030?", opts:["50% renovável","75% renovável","100% energia renovável","Energia nuclear"], a:2,
        exp:"✅ Correto: Cabo Verde ambiciona 100% de energia renovável até 2030.\n❌ 50% e 75% são metas intermédias já ultrapassadas em ambição.\n❌ Energia nuclear é inviável para um país desta dimensão e sem recursos para tal tecnologia." },
      { q:"Qual é o principal risco da dependência excessiva do turismo?", opts:["Nenhum","Vulnerabilidade a crises externas","Excesso de emprego","Poluição excessiva"], a:1,
        exp:"✅ Correto: A pandemia demonstrou que a dependência excessiva do turismo torna Cabo Verde extremamente vulnerável a choques externos.\n❌ Nenhum risco contradiz a experiência da pandemia.\n❌ Excesso de emprego é o oposto — o problema é desemprego quando o turismo cai.\n❌ Poluição é uma preocupação real mas não o risco principal da dependência." },
      { q:"Como se chama o quadro estratégico de longo prazo de Cabo Verde?", opts:["Agenda 2030","PEDS","Blue Economy Plan","Visão 2030"], a:1,
        exp:"✅ Correto: O PEDS (Plano Estratégico de Desenvolvimento Sustentável) é o quadro estratégico que orienta as políticas de desenvolvimento.\n❌ Agenda 2030 é o quadro global da ONU, não especificamente cabo-verdiano.\n❌ Blue Economy Plan não é o nome oficial do plano estratégico.\n❌ Visão 2030 era o nome anterior — o instrumento atual é o PEDS." },
      { q:"O que é a 'Economia Azul' para Cabo Verde?", opts:["Exportação de água","Aproveitamento sustentável dos oceanos","Pesca predatória","Turismo de cruzeiros apenas"], a:1,
        exp:"✅ Correto: A Economia Azul engloba pesca sustentável, turismo náutico, energia das ondas e logística marítima.\n❌ Exportação de água — Cabo Verde importa e dessaliniza água, não exporta.\n❌ Pesca predatória seria ilegal e insustentável — o oposto do conceito.\n❌ Turismo de cruzeiros é apenas uma parte da Economia Azul." },
      { q:"Qual é um dos maiores problemas sociais urbanos de Cabo Verde em 2026?", opts:["Excesso de população","Violência urbana e tráfico de droga","Falta de religião","Excesso de turismo"], a:1,
        exp:"✅ Correto: A violência urbana, especialmente na Praia e Mindelo, ligada a gangues e ao tráfico, é um dos maiores desafios sociais.\n❌ Excesso de população — Cabo Verde tem baixa densidade e emigração constante.\n❌ Falta de religião — Cabo Verde é um dos países mais religiosos de África.\n❌ Excesso de turismo poderia ser um problema futuro mas não é o problema social urgente." },
      { q:"Qual é o principal problema da dessalinização como solução para a água?", opts:["É proibida","É muito cara e dependente de energia","É ineficaz","Polui o mar"], a:1,
        exp:"✅ Correto: A dessalinização é essencial mas muito cara energeticamente — daí a importância das renováveis também para a água.\n❌ Não é proibida — é amplamente usada em Cabo Verde.\n❌ É eficaz — fornece a maior parte da água potável.\n❌ O impacto ambiental existe mas não a poluição grave do mar que a tornaria inviável." },
      { q:"Que cabo submarino melhora a conectividade digital de Cabo Verde?", opts:["AfricaConnect","Equiano","ATLANTIS-2","EllaLink"], a:3,
        exp:"✅ Correto: O EllaLink conecta Cabo Verde à Europa e América do Sul, melhorando a conectividade digital.\n❌ AfricaConnect é um projeto de rede académica africana, diferente.\n❌ Equiano é o cabo do Google que liga Portugal à África do Sul, não especificamente Cabo Verde.\n❌ ATLANTIS-2 é um cabo mais antigo e diferente do EllaLink." },
      { q:"Qual é o papel da diáspora no desenvolvimento futuro de Cabo Verde?", opts:["Nenhum","Envio de remessas apenas","Investimento, conhecimento e advocacy internacional","Regresso em massa"], a:2,
        exp:"✅ Correto: A diáspora pode ser motor de desenvolvimento através de investimento, transferência de competências e influência internacional.\n❌ Nenhum papel seria ignorar 1 milhão de pessoas com ligação ao país.\n❌ Só remessas subestima — há também investimento e transferência de conhecimento.\n❌ Regresso em massa não é realista nem necessariamente benéfico sem condições económicas." },
      { q:"Qual setor emergente tem grande potencial para Cabo Verde?", opts:["Petróleo","Indústria pesada","Economia digital e tecnologia","Mineração"], a:2,
        exp:"✅ Correto: A economia digital, os serviços tecnológicos e o hub atlântico de dados são setores com grande potencial.\n❌ Petróleo — não há petróleo confirmado em Cabo Verde.\n❌ Indústria pesada — faltam matérias-primas, água e mercado para isso.\n❌ Mineração — os recursos minerais de Cabo Verde são muito limitados." },
      { q:"Como é que Cabo Verde pode reter talentos em 2026?", opts:["Fechar as fronteiras","Criar ecossistemas de inovação e startups","Aumentar impostos","Proibir estudos no exterior"], a:1,
        exp:"✅ Correto: Incubadoras, startups e condições para empreendedorismo são as estratégias mais eficazes para reter jovens talentos.\n❌ Fechar fronteiras seria autoritário e contraproducente numa economia aberta.\n❌ Aumentar impostos afastaria ainda mais os investidores e empreendedores.\n❌ Proibir estudos no exterior seria negar às pessoas o direito à educação." },
      { q:"Qual é o maior legado que Cabo Verde pode oferecer ao mundo?", opts:["Petróleo","Tecnologia militar","Um modelo de resiliência, democracia e identidade crioula","Exportação agrícola"], a:2,
        exp:"✅ Correto: O maior legado é a sua história de resiliência, democracia exemplar em África e a riqueza de uma identidade crioula universal.\n❌ Petróleo — não existe.\n❌ Tecnologia militar — Cabo Verde não tem indústria militar.\n❌ Exportação agrícola é impossível à escala relevante dado o clima árido." },
      { q:"O que é o 'Nexo Água-Energia-Alimentação' para Cabo Verde?", opts:["Um programa da ONU","A interdependência crítica entre água, energia e alimentos","Um partido político","Um festival"], a:1,
        exp:"✅ Correto: A interdependência entre água (escassa), energia (necessária para dessalinizar) e alimentos (importados) é o triângulo crítico.\n❌ É um conceito técnico de sustentabilidade, não um programa específico da ONU.\n❌ Partido político e festival não têm relação com este conceito." },
      { q:"Qual tipo de turismo de nicho tem crescido em Cabo Verde?", opts:["Turismo de massas","Turismo de cruzeiros apenas","Turismo de natureza, surf e mergulho","Turismo de saúde"], a:2,
        exp:"✅ Correto: Natureza (trilhos, vulcões), surf (São Vicente, Santo Antão) e mergulho são nichos crescentes que diversificam a oferta.\n❌ Turismo de massas já existe — o nicho é precisamente uma alternativa a isso.\n❌ Cruzeiros são parte do turismo mas não o nicho de maior crescimento.\n❌ Turismo de saúde existe marginalmente mas não é o nicho principal." },
      { q:"Qual é a percentagem de energia renovável em Cabo Verde em 2026?", opts:["Menos de 20%","Cerca de 30-40%","Mais de 50%","100% já alcançado"], a:2,
        exp:"✅ Correto: Em 2026, Cabo Verde já ultrapassou os 50% de energia renovável, estando em rota para os 100% em 2030.\n❌ Menos de 20% subestima os progressos já feitos na última década.\n❌ 30-40% também está abaixo dos progressos reais.\n❌ 100% ainda não foi alcançado — é a meta para 2030." },
    ]
  }
];

const STORAGE_KEY = "cvquiz2026_v2";

function loadProgress() {
  try { const r = localStorage.getItem(STORAGE_KEY); return r ? JSON.parse(r) : {}; }
  catch { return {}; }
}
function saveProgress(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); } catch {}
}

const C = {
  cream: "#fffbf5",
  softbg: "#fdf6ee",
  card: "#ffffff",
  text: "#3d2c1e",
  muted: "#8a7060",
  border: "#e8d5c4",
  correct: { bg:"#dcfce7", border:"#86efac", text:"#14532d" },
  wrong:   { bg:"#fee2e2", border:"#fca5a5", text:"#7f1d1d" },
  neutral: { bg:"#f3f4f6", border:"#d1d5db", text:"#374151" },
};

export default function App() {
  const [screen, setScreen] = useState("loading");
  const [progress, setProgress] = useState({});
  const [players, setPlayers] = useState(DEFAULT_PLAYERS);
  const [editingNames, setEditingNames] = useState(false);
  const [draftNames, setDraftNames] = useState(DEFAULT_PLAYERS);
  const [player, setPlayer] = useState(null);
  const [level, setLevel] = useState(null);
  const [qi, setQi] = useState(0);
  const [selected, setSelected] = useState(null);
  const [score, setScore] = useState(0);
  const [showExp, setShowExp] = useState(false);

  useEffect(() => {
    const p = loadProgress();
    setProgress(p);
    try {
      const r = localStorage.getItem(PLAYERS_KEY);
      if (r) { const saved = JSON.parse(r); setPlayers(saved); setDraftNames(saved); }
    } catch {}
    setScreen("playerSelect");
  }, []);

  async function saveNames() {
    const trimmed = draftNames.map(n => n.trim() || "Jogador");
    setPlayers(trimmed);
    setDraftNames(trimmed);
    try { localStorage.setItem(PLAYERS_KEY, JSON.stringify(trimmed)); } catch {}
    setEditingNames(false);
  }

  const lc = level ? LEVEL_COLORS[level.id - 1] : LEVEL_COLORS[0];
  const pg = progress[player] || {};
  const lvlDone = id => pg[id]?.done;
  const lvlScore = id => pg[id]?.score ?? 0;
  const stars = id => { if (!lvlDone(id)) return null; const s = lvlScore(id); return s >= 13 ? 3 : s >= 9 ? 2 : 1; };
  const totalScore = p => Object.values(progress[p] || {}).reduce((a, v) => a + (v.score || 0), 0);
  const totalMax = p => Object.values(progress[p] || {}).reduce((a, v) => a + (v.total || 0), 0);
  const levelsCompleted = p => Object.values(progress[p] || {}).filter(v => v.done).length;

  function selectPlayer(p) { setPlayer(p); setScreen("levelSelect"); }
  function selectLevel(l) { setLevel(l); setQi(0); setScore(0); setSelected(null); setShowExp(false); setScreen("intro"); }
  function startQuiz() { setScreen("quiz"); }

  function choose(idx) {
    if (selected !== null) return;
    setSelected(idx);
    setShowExp(true);
    if (idx === level.questions[qi].a) setScore(s => s + 1);
  }

  async function next() {
    if (qi + 1 >= level.questions.length) {
      const newProg = { ...progress, [player]: { ...(progress[player] || {}), [level.id]: { done: true, score, total: 15 } } };
      setProgress(newProg);
      saveProgress(newProg);
      setScreen("result");
    } else { setQi(q => q + 1); setSelected(null); setShowExp(false); }
  }

  const q = level?.questions[qi];

  const sBtn = (bg, color="#3d2c1e", border=bg) => ({
    background: bg, color, border: `2px solid ${border}`,
    borderRadius: 14, padding: "11px 20px", cursor: "pointer",
    fontWeight: 600, fontSize: 14, fontFamily: "inherit",
    transition: "transform 0.1s", letterSpacing: 0.3,
  });

  const cardStyle = { background: C.card, borderRadius: 22, padding: "24px 22px", boxShadow: "0 2px 20px rgba(180,140,110,0.13)", border: `1.5px solid ${C.border}`, marginBottom: 16 };

  if (screen === "loading") return (
    <div style={{ minHeight: "100vh", background: C.cream, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 12 }}>
      <div style={{ fontSize: 48 }}>🇨🇻</div>
      <div style={{ color: C.muted, fontSize: 16 }}>A carregar o quiz...</div>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: C.cream, fontFamily: "'Segoe UI', 'Helvetica Neue', sans-serif", color: C.text, paddingBottom: 40 }}>
      {/* Header */}
      <div style={{ background: "#fff", borderBottom: `2px solid ${C.border}`, padding: "14px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 8 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ fontSize: 32 }}>🇨🇻</div>
          <div>
            <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>Quiz Cabo Verde</div>
            <div style={{ fontSize: 11, color: C.muted }}>Conhece as tuas ilhas!</div>
          </div>
        </div>
        {player && (
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <button onClick={() => setScreen("leaderboard")} style={sBtn(PASTEL.yellow.bg, PASTEL.yellow.dark, PASTEL.yellow.border)}>🏆 Ranking</button>
            <button onClick={() => setScreen("levelSelect")} style={sBtn(PASTEL.sky.bg, PASTEL.sky.dark, PASTEL.sky.border)}>🗺️ Níveis</button>
            <button onClick={() => setScreen("playerSelect")} style={sBtn(C.border, C.muted, C.border)}>👤 {player}</button>
          </div>
        )}
      </div>

      <div style={{ maxWidth: 680, margin: "0 auto", padding: "24px 16px" }}>

        {/* PLAYER SELECT */}
        {screen === "playerSelect" && !editingNames && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 28 }}>
              <div style={{ fontSize: 64, marginBottom: 8 }}>🌊</div>
              <h1 style={{ margin: "0 0 6px", fontSize: 26, color: C.text }}>Quiz Cabo Verde 2026</h1>
              <p style={{ color: C.muted, margin: 0, fontSize: 15 }}>Quem vai jogar hoje?</p>
            </div>
            {players.map((p, i) => {
              const done = levelsCompleted(p), sc = totalScore(p);
              const col = LEVEL_COLORS[i * 2];
              return (
                <button key={p} onClick={() => selectPlayer(p)} style={{ ...sBtn(col.bg, col.dark, col.border), width: "100%", marginBottom: 10, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", fontSize: 15, borderRadius: 16 }}>
                  <span style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{ fontSize: 22 }}>👤</span> {p}
                  </span>
                  {done > 0 && <span style={{ color: col.text, opacity: 0.8, fontSize: 13 }}>{done}/10 · {sc} pts</span>}
                  {done === 0 && <span style={{ color: col.text, opacity: 0.5, fontSize: 13 }}>Novo jogador</span>}
                </button>
              );
            })}
            <button onClick={() => { setDraftNames([...players]); setEditingNames(true); }}
              style={{ ...sBtn(C.softbg, C.muted, C.border), width: "100%", marginTop: 6, fontSize: 14 }}>
              ✏️ Editar nomes dos jogadores
            </button>
          </div>
        )}

        {/* EDIT NAMES */}
        {screen === "playerSelect" && editingNames && (
          <div style={cardStyle}>
            <h2 style={{ margin: "0 0 6px", color: C.text, fontSize: 20 }}>✏️ Nomes da Família</h2>
            <p style={{ color: C.muted, fontSize: 14, marginTop: 0, marginBottom: 20 }}>Escreve os nomes de cada jogador</p>
            {draftNames.map((name, i) => {
              const col = LEVEL_COLORS[i * 2];
              return (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ background: col.bg, border: `2px solid ${col.border}`, borderRadius: 10, width: 36, height: 36, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, flexShrink: 0 }}>👤</div>
                  <input
                    value={name}
                    onChange={e => { const d = [...draftNames]; d[i] = e.target.value; setDraftNames(d); }}
                    placeholder={`Jogador ${i + 1}`}
                    maxLength={20}
                    style={{ flex: 1, border: `2px solid ${col.border}`, borderRadius: 10, padding: "10px 14px", fontSize: 15, fontFamily: "inherit", background: col.bg, color: col.dark, outline: "none" }}
                  />
                </div>
              );
            })}
            <div style={{ display: "flex", gap: 10, marginTop: 8 }}>
              <button onClick={() => setEditingNames(false)} style={{ ...sBtn(C.softbg, C.muted, C.border), flex: 1 }}>Cancelar</button>
              <button onClick={saveNames} style={{ ...sBtn(PASTEL.mint.bg, PASTEL.mint.dark, PASTEL.mint.border), flex: 2, fontWeight: 700 }}>✅ Guardar nomes</button>
            </div>
          </div>
        )}

        {/* LEVEL SELECT */}
        {screen === "levelSelect" && (
          <div>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <h2 style={{ margin: "0 0 4px", color: C.text }}>👤 {player}</h2>
              <p style={{ color: C.muted, margin: 0 }}>Escolhe um nível para explorar</p>
              <div style={{ display: "flex", gap: 16, justifyContent: "center", marginTop: 10, fontSize: 13, color: C.muted }}>
                <span>✅ {levelsCompleted(player)}/10 completos</span>
                <span>⭐ {totalScore(player)} pontos</span>
              </div>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
              {LEVELS.map(l => {
                const col = LEVEL_COLORS[l.id - 1];
                const done = lvlDone(l.id), s = lvlScore(l.id), st = stars(l.id);
                return (
                  <button key={l.id} onClick={() => selectLevel(l)} style={{ background: col.bg, border: `2px solid ${col.border}`, borderRadius: 18, padding: "16px 14px", cursor: "pointer", color: col.dark, textAlign: "left", fontFamily: "inherit" }}>
                    <div style={{ fontSize: 28, marginBottom: 6 }}>{l.icon}</div>
                    <div style={{ fontWeight: 700, fontSize: 12, color: col.text, opacity: 0.7 }}>NÍVEL {l.id}</div>
                    <div style={{ fontWeight: 600, fontSize: 13, lineHeight: 1.4, marginTop: 2 }}>{l.title}</div>
                    {done && <div style={{ marginTop: 6, fontSize: 13 }}>{"⭐".repeat(st)} <span style={{ opacity: 0.7, fontSize: 12 }}>{s}/15</span></div>}
                    {!done && <div style={{ marginTop: 6, fontSize: 12, opacity: 0.5 }}>Não jogado ainda</div>}
                  </button>
                );
              })}
            </div>
            <button onClick={() => setScreen("leaderboard")} style={{ ...sBtn(PASTEL.yellow.bg, PASTEL.yellow.dark, PASTEL.yellow.border), width: "100%", marginTop: 16 }}>🏆 Ver Ranking da Família</button>
          </div>
        )}

        {/* INTRO */}
        {screen === "intro" && level && (
          <div style={cardStyle}>
            <div style={{ textAlign: "center", marginBottom: 20 }}>
              <div style={{ fontSize: 60, marginBottom: 8 }}>{level.icon}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: lc.text, letterSpacing: 2, textTransform: "uppercase", marginBottom: 4 }}>Nível {level.id}</div>
              <h2 style={{ margin: "0 0 16px", fontSize: 22, color: C.text }}>{level.title}</h2>
              <div style={{ background: lc.bg, border: `2px solid ${lc.border}`, borderRadius: 16, padding: "16px 18px", color: lc.dark, lineHeight: 1.8, fontSize: 15, fontStyle: "italic", textAlign: "left" }}>
                {level.intro}
              </div>
            </div>
            <div style={{ textAlign: "center", color: C.muted, fontSize: 13, marginBottom: 18 }}>
              15 perguntas com explicações · Boa sorte, {player}! 🌊
            </div>
            <button onClick={startQuiz} style={{ ...sBtn(lc.bg, lc.dark, lc.border), width: "100%", fontSize: 16, padding: "14px", borderRadius: 16 }}>
              Começar o Quiz →
            </button>
          </div>
        )}

        {/* QUIZ */}
        {screen === "quiz" && level && q && (
          <div>
            {/* Progress */}
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
              <span style={{ fontSize: 13, color: C.muted }}>{level.icon} {level.title}</span>
              <span style={{ fontWeight: 700, color: lc.dark, fontSize: 14 }}>{qi + 1} / 15</span>
            </div>
            <div style={{ background: C.border, borderRadius: 99, height: 8, marginBottom: 20 }}>
              <div style={{ background: lc.border, height: 8, borderRadius: 99, width: `${(qi / 15) * 100}%`, transition: "width 0.4s" }} />
            </div>

            <div style={cardStyle}>
              <div style={{ fontWeight: 700, fontSize: 17, lineHeight: 1.6, marginBottom: 20, color: C.text }}>{q.q}</div>
              {q.opts.map((o, i) => {
                const isCorrect = i === q.a;
                const isSelected = i === selected;
                let style = { ...C.neutral };
                if (selected !== null) {
                  if (isCorrect) style = C.correct;
                  else if (isSelected) style = C.wrong;
                }
                return (
                  <button key={i} onClick={() => choose(i)} style={{
                    width: "100%", background: style.bg, border: `2px solid ${style.border}`,
                    borderRadius: 14, padding: "13px 16px", color: style.text,
                    textAlign: "left", marginBottom: 10, cursor: selected === null ? "pointer" : "default",
                    fontSize: 15, fontFamily: "inherit", fontWeight: isSelected || (selected !== null && isCorrect) ? 600 : 400,
                    transition: "all 0.2s",
                  }}>
                    <span style={{ marginRight: 10, fontWeight: 700, opacity: 0.6 }}>{"ABCD"[i]}.</span>{o}
                    {selected !== null && isCorrect && <span style={{ float: "right" }}>✅</span>}
                    {selected !== null && isSelected && !isCorrect && <span style={{ float: "right" }}>❌</span>}
                  </button>
                );
              })}

              {showExp && (
                <div style={{ marginTop: 8, background: C.softbg, border: `1.5px solid ${C.border}`, borderRadius: 14, padding: "16px 18px" }}>
                  <div style={{ fontWeight: 700, fontSize: 13, color: C.muted, marginBottom: 8, letterSpacing: 1, textTransform: "uppercase" }}>Explicação</div>
                  <div style={{ fontSize: 14, lineHeight: 1.9, color: C.text, whiteSpace: "pre-line" }}>{q.exp}</div>
                </div>
              )}

              {selected !== null && (
                <button onClick={next} style={{ ...sBtn(lc.bg, lc.dark, lc.border), width: "100%", marginTop: 14, fontSize: 15, padding: "13px", borderRadius: 14 }}>
                  {qi + 1 < 15 ? "Próxima pergunta →" : "Ver Resultado 🎉"}
                </button>
              )}
              <div style={{ textAlign: "center", marginTop: 10, color: C.muted, fontSize: 13 }}>
                Pontos acumulados: {score} / {qi + (selected !== null ? 1 : 0)}
              </div>
            </div>
          </div>
        )}

        {/* RESULT */}
        {screen === "result" && level && (
          <div style={cardStyle}>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontSize: 64, marginBottom: 8 }}>{score >= 13 ? "🏆" : score >= 9 ? "🥈" : "🥉"}</div>
              <div style={{ fontSize: 12, fontWeight: 700, color: lc.text, letterSpacing: 2, textTransform: "uppercase" }}>Resultado Final</div>
              <h2 style={{ margin: "6px 0 4px" }}>{level.icon} {level.title}</h2>
              <div style={{ fontSize: 56, fontWeight: 900, margin: "14px 0", color: lc.dark }}>
                {score}<span style={{ fontSize: 24, color: C.muted }}>/15</span>
              </div>
              <div style={{ fontSize: 22, marginBottom: 10 }}>{"⭐".repeat(stars(level.id))}</div>
              <div style={{ background: lc.bg, borderRadius: 14, padding: "14px 16px", color: lc.dark, fontSize: 15, lineHeight: 1.7, marginBottom: 22 }}>
                {score >= 13 ? "Extraordinário! Podes ser embaixador de Cabo Verde! 🇨🇻" :
                  score >= 9 ? "Muito bem! Conheces bem o teu lindo arquipélago!" :
                    score >= 6 ? "Bom esforço! Cabo Verde tem sempre mais para ensinar..." :
                      "Continua a explorar — as ilhas guardam muitos segredos! 🌊"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
                <button onClick={() => selectLevel(level)} style={{ ...sBtn(PASTEL.sky.bg, PASTEL.sky.dark, PASTEL.sky.border), fontSize: 15 }}>🔄 Repetir este nível</button>
                <button onClick={() => setScreen("levelSelect")} style={{ ...sBtn(lc.bg, lc.dark, lc.border), fontSize: 15 }}>🗺️ Escolher outro nível</button>
                <button onClick={() => setScreen("leaderboard")} style={{ ...sBtn(PASTEL.yellow.bg, PASTEL.yellow.dark, PASTEL.yellow.border), fontSize: 15 }}>🏆 Ver Ranking da Família</button>
              </div>
            </div>
          </div>
        )}

        {/* LEADERBOARD */}
        {screen === "leaderboard" && (
          <div>
            <h2 style={{ textAlign: "center", marginBottom: 6, color: C.text }}>🏆 Ranking da Família</h2>
            <p style={{ textAlign: "center", color: C.muted, marginBottom: 20, fontSize: 14 }}>Quem sabe mais sobre Cabo Verde?</p>
            {[...PLAYERS].sort((a, b) => totalScore(b) - totalScore(a)).map((p, i) => {
              const sc = totalScore(p), mx = totalMax(p), done = levelsCompleted(p);
              const medals = ["🥇", "🥈", "🥉", "4️⃣", "5️⃣"];
              const col = LEVEL_COLORS[i];
              return (
                <div key={p} style={{ background: i === 0 ? col.bg : C.card, border: `2px solid ${i === 0 ? col.border : C.border}`, borderRadius: 18, padding: "16px 18px", marginBottom: 10, display: "flex", alignItems: "center", gap: 14 }}>
                  <span style={{ fontSize: 28, minWidth: 36 }}>{medals[i]}</span>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 700, fontSize: 16, color: C.text }}>{p}</div>
                    <div style={{ fontSize: 12, color: C.muted }}>{done} nível{done !== 1 ? "is" : ""} completo{done !== 1 ? "s" : ""}</div>
                    {mx > 0 && (
                      <div style={{ background: C.border, borderRadius: 99, height: 5, marginTop: 6 }}>
                        <div style={{ background: col.border, height: 5, borderRadius: 99, width: `${Math.round(sc / mx * 100)}%` }} />
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: "right" }}>
                    <div style={{ fontWeight: 900, fontSize: 24, color: i === 0 ? col.dark : C.text }}>{sc}</div>
                    <div style={{ fontSize: 11, color: C.muted }}>pontos</div>
                  </div>
                </div>
              );
            })}
            <button onClick={() => player ? setScreen("levelSelect") : setScreen("playerSelect")} style={{ ...sBtn(C.softbg, C.text, C.border), width: "100%", marginTop: 10 }}>← Voltar</button>
          </div>
        )}
      </div>
    </div>
  );
}
