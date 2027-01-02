// Thème : prépositions fixes, cours Néerlandais 4.1
{
// [numéro, expression, préposition, phrase, traduction du dictionnaire, prépositions à ne pas proposer, 2e phrase]
const W=[
["1","blij zijn _","met","Hij is blij _ zijn cadeau.","se réjouir de",["voor","over","van","in"]],
["2","antwoorden _","op","Je antwoordt niet _ mijn vraag!","répondre à",["met"]],
["3","een gebrek _","aan","Dat is een gebrek _ respect!","manque de",[]],
["4","spijt hebben _","van","Hij heeft zijn studies niet afgemaakt. Daar heeft hij nu spijt _.","regretter, se repentir de",["over"]],
["5","wachten _","op","Ik heb een kwartier _ jou gewacht.","attendre",["met","voor"]],
["6","respect _","voor","Je moet respect hebben _ zijn keuze.","respect envers, pour",["van"]],
["7","goed / slecht zijn _ (effect)","voor","Roken is slecht _ de gezondheid.","(slecht) mauvais pour",[]],
["8","goed / slecht zijn _ (talent)","in","Ik ben niet goed _ wiskunde.","(goed) bon en",["met"]],
["9","geloven _","in","Geloof jij _ God? Nee, ik geloof _ mezelf.","croire en, à",["aan"]],
["10","behoefte hebben _","aan","Ik heb behoefte _ meer uitleg.","avoir besoin de",["naar","voor"]],
["11","verliefd zijn _","op","Hij is verliefd _ zijn collega.","être amoureux de",[]],
["12","een hekel hebben _","aan","Hij heeft een hekel _ vertragingen.","détester",[]],
["13","jaloers zijn _","op","Hij is jaloers _ knappere mannen.","être jaloux de, envier",[]],
["14","sterven _","aan","Hij is gestorven _ een hartaanval.","mourir de",["van"]],
["15","bang zijn _","voor","Ben jij bang _ de dood?","avoir peur de",["van"]],
["16","verantwoordelijk zijn _","voor","Hij is verantwoordelijk _ de boekhouding.","être responsable de",["in"]],
["17","een invloed hebben _","op","Dit geneesmiddel heeft een invloed _ de bloeddruk.","influence sur",["van","voor"]],
["18","last hebben _","van","Heb jij last _ je ademhaling?","avoir mal à, être sujet à",["met"]],
["19","zich ergeren _","aan","Ik erger me _ mensen die luid telefoneren.","s'irriter de, contre",["over"]],
["20","_ vakantie gaan","op","Ga je deze week _ vakantie?","partir en vacances",["met"]],
["21","het eens zijn _","met","Ik ben het meestal eens _ de leraar.","être d'accord avec",["over"]],
["22","rekening houden _","met","Je moet rekening houden _ de weersomstandigheden.","tenir compte de",[]],
["23","lijken _","op","Hij lijkt _ zijn vader.","ressembler à",["met"]],
["24","dol zijn _","op","Ik ben dol _ verrassingen.","adorer, raffoler de",["van"]],
["25","akkoord gaan _","met","Ga je akkoord _ deze stelling?","souscrire à",["over"]],
["26","geld uitgeven _","aan","Zij geeft enorm veel geld uit _ kleren.","dépenser de l'argent en",["voor","op","in"]],
["27","zich bemoeien _","met","Je moet je niet bemoeien _ mijn zaken!","se mêler de",["in","over"]],
["28","gek zijn _","op","Ik ben gek _ mijn zus.","raffoler de, adorer",["van","met"]],
["29","risico hebben _","op","Rokers hebben een verhoogd risico _ kanker.","risque de",["van","voor"]],
["30","gaan _ (de tekst gaat _...)","over","Waar_ ging de film?","traiter de",["in","naar","met"]],
["31","zorgen _","voor","Zij zorgt goed _ haar drie kinderen.","s'occuper de ; causer",[],"De staking zorgde _ veel vertraging."],
["32","verdedigen _","tegen","De soldaten verdedigen ons _ de vijand.","",["voor","van"]],
["33","genieten _","van","Ik zit te genieten _ een aperitief.","jouir de, savourer",["met","in"]],
["34","_ plaats van","in","Ik drink water _ plaats van wijn.","au lieu de, plutôt que de",[]],
["35","uitkijken _","naar","Ik kijk uit _ volgend weekend!","aspirer à",["op","over","voor"]],
["36","bedanken _","voor","Bedankt _ uw aandacht.","(bedankt) merci pour",[]],
["37","zich schamen _","voor","Hij schaamt zich _ zijn lichaam.","avoir honte de",["over","van"]],
["38","een beroep doen _","op","Als je juridische vragen hebt, kan je een beroep doen _ een advocaat.","faire appel à",[]],
["39","zich concentreren _","op","Concentreer je _ 1 ding.","se concentrer sur",["in","met"]],
["40","denken _","aan","Denk je vaak _ je grootmoeder?","penser à",["over","van","in"]],
["41","een herinnering _","aan","Ik heb goede herinneringen _ mijn kindertijd.","souvenir de",["van","over"]],
["42","aandacht hebben _","voor","Ik heb gestemd op een partij die aandacht heeft _ het milieu.","",["van","aan"]],
["43a","praten _","over","We praten _ vroeger.","parler de",["van"]],
["43b","praten _","met","Ik praat een beetje _ de andere cursisten.","discuter avec",["tegen","over","voor","van"]],
["43c","praten _","tegen","Zwijg als de baas _ jou praat!","parler à",["met","over","voor","van","naar"]],
["44","beschermen _","tegen","Deze crème beschermt goed _ de zon.","protéger contre",["voor","in"]],
["45","onder de indruk zijn _","van","Ik ben onder de indruk _ jouw Nederlands!","être impressionné par",["in"]],
["46","zich bezighouden _","met","In mijn functie houd ik me vooral bezig _ het onthaal van klanten.","s'occuper de",["in"]],
["47","aanpassen _","aan","Je moet je aanpassen _ de nieuwe omstandigheden.","s'adapter à",["voor","op","in"]],
["48","reageren _","op","Ik reageer niet _ elk bericht.","réagir à",["met","in"]],
["49","rekenen _","op","Je kan _ mij rekenen!","compter sur",["met"]],
["50","vergelijken _","met","Ze vergelijken de cijfers van dit jaar _ die van vorig jaar.","comparer à, avec",["aan","tegen"]]
];
// anglais écrit par Claude
const WE={"1":"to be happy with","2":"to answer, reply to","3":"a lack of","4":"to regret","5":"to wait for","6":"respect for","7":"to be good / bad for","8":"to be good / bad at","9":"to believe in","10":"to need, have a need for","11":"to be in love with","12":"to hate, strongly dislike","13":"to be jealous of","14":"to die of","15":"to be afraid of","16":"to be responsible for","17":"to have an influence on","18":"to be bothered by, have trouble with","19":"to be annoyed by","20":"to go on holiday","21":"to agree with","22":"to take into account","23":"to look like, resemble","24":"to be very fond of, love","25":"to agree to","26":"to spend money on","27":"to interfere in","28":"to be crazy about","29":"to be at risk of","30":"to be about","31":"to take care of; to cause","32":"to defend against","33":"to enjoy","34":"instead of","35":"to look forward to","36":"to thank for","37":"to be ashamed of","38":"to call on, turn to","39":"to concentrate on","40":"to think of","41":"a memory of","42":"to pay attention to, care about","43a":"to talk about","43b":"to talk with","43c":"to talk to","44":"to protect from","45":"to be impressed by","46":"to deal with, be busy with","47":"to adapt to","48":"to react, respond to","49":"to count on","50":"to compare with"};
const PREPS=["op","aan","voor","met","van","in","over","naar","tegen"],by=Object.fromEntries(W.map(w=>[w[0],w])),mean=(w,lang)=>lang==="en"?WE[w[0]]:w[4],fill=(s,w)=>s.replaceAll("_",w[2]);
window.KETCH.push({
  id:"prep",group:"words",title:{fr:"Prépositions fixes",en:"Fixed prepositions"},
  source:{fr:"Expressions et phrases du cours Néerlandais 4.1, traductions relevées dans un dictionnaire néerlandais-français.",en:"Expressions and sentences from the Dutch 4.1 course. English translations written by Claude, not checked against a dictionary."},
  ids:W.map(w=>w[0]),
  // « _ » marque le trou ; l'appli tire trois mauvaises réponses dans wrong
  choice(id,lang){const w=by[id];return{head:w[1],trad:mean(w,lang),sentence:w[3],good:w[2],wrong:PREPS.filter(p=>p!==w[2]&&!w[5].includes(p)),say:fill(w[3],w)}},
  recap(id,lang){const w=by[id];return[fill(w[1],w),mean(w,lang)||fill(w[3],w)]},
  list({lang,status}){return PREPS.map(p=>`<div class="panel group"><h2 lang="nl">${p}</h2><ul>${W.filter(w=>w[2]===p).map(w=>`<li><div class="duo"><b lang="nl">${fill(w[1],w)}</b><em>${status(w[0])}</em></div>${mean(w,lang)?`<span>${mean(w,lang)}</span>`:""}<i lang="nl">${fill(w[3],w)}${w[6]?" "+fill(w[6],w):""}</i></li>`).join("")}</ul></div>`).join("")}
});
}
