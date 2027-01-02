// Thème : verbes réguliers, règle SoFTKeTCHuP (règle et verbes ajoutés par Claude)
{
// infinitif, prétérit, parfait, dernier son sans -en
const R="werken werkte gewerkt k|maken maakte gemaakt k|koken kookte gekookt k|roken rookte gerookt k|pakken pakte gepakt k|plakken plakte geplakt k|fietsen fietste gefietst s|kussen kuste gekust s|missen miste gemist s|dansen danste gedanst s|poetsen poetste gepoetst s|wachten wachtte gewacht t|praten praatte gepraat t|zetten zette gezet t|rusten rustte gerust t|stoppen stopte gestopt p|hopen hoopte gehoopt p|kloppen klopte geklopt p|stappen stapte gestapt p|schoppen schopte geschopt p|straffen strafte gestraft f|blaffen blafte geblaft f|juichen juichte gejuicht ch|kuchen kuchte gekucht ch|wonen woonde gewoond n|spelen speelde gespeeld l|leren leerde geleerd r|horen hoorde gehoord r|bellen belde gebeld l|luisteren luisterde geluisterd r|regenen regende geregend n|tekenen tekende getekend n|leven leefde geleefd v|geloven geloofde geloofd v|proeven proefde geproefd v|reizen reisde gereisd z|verhuizen verhuisde verhuisd z|branden brandde gebrand d|antwoorden antwoordde geantwoord d|schudden schudde geschud d|voelen voelde gevoeld l|draaien draaide gedraaid j|gooien gooide gegooid j|bouwen bouwde gebouwd w|leggen legde gelegd g|zagen zaagde gezaagd g|volgen volgde gevolgd g|kammen kamde gekamd m".split("|").map(r=>r.split(" ")),KET=["s","f","t","k","ch","p"];
const by=Object.fromEntries(R.map(r=>[r[0],r])),end=r=>KET.includes(r[3])?"-te":"-de";
const why={fr:(s,x,y)=>s+"- finit par le son "+x+", qui "+(y?"est":"n'est pas")+" dans SoFTKeTCHuP.",en:(s,x,y)=>s+"- ends in the sound "+x+", which is "+(y?"":"not ")+"in SoFTKeTCHuP."};
window.KETCH.push({
  id:"reg",group:"verbs",title:{fr:"Réguliers : -te ou -de",en:"Regular: -te or -de"},
  source:{fr:"Règle SoFTKeTCHuP et verbes de l'exercice ajoutés par Claude.",en:"SoFTKeTCHuP rule and exercise verbs added by Claude."},
  ids:R.map(r=>r[0]),
  choice(id,lang){const r=by[id];return{head:id,options:["-te","-de"],fixed:true,good:end(r),why:why[lang](id.slice(0,-2),r[3],end(r)==="-te"),rows:[["past",r[1]],["perf",r[2]]],say:r.slice(0,3).join(", ")}},
  recap(id){const r=by[id];return[id,end(r)+" : "+r[1]+", "+r[2]]},
  rule:{fr:`<h2>Verbes réguliers<br>&#8209;te ou &#8209;de ?</h2>
<p class="mnemo" role="img" aria-label="SoFTKeTCHuP"><b>S</b>o<b>F</b><b>T</b><b>K</b>e<b>T</b><b>CH</b>u<b>P</b></p>
<p>Enlève <b>-en</b> de l'infinitif et écoute le dernier son. Seules les consonnes de SoFTKeTCHuP comptent : s, f, t, k, ch, p.</p>
<dl class="left">
<div><dt><b>Le son y est</b>-te(n), ge-…-t</dt><dd lang="nl">werken<br>werkte, gewerkt</dd></div>
<div><dt><b>Le son n'y est pas</b>-de(n), ge-…-d</dt><dd lang="nl">wonen<br>woonde, gewoond</dd></div>
</dl>
<details><summary>Les pièges</summary><ul class="traps">
<li><b>v et z deviennent f et s à l'écrit</b><span>Pars de l'infinitif : v et z ne sont pas dans le mot, donc -de. <i lang="nl">leven, leefde, geleefd</i> ; <i lang="nl">reizen, reisde, gereisd</i>.</span></li>
<li><b>Radical en t ou d</b><span>La consonne double au prétérit, jamais à la fin du parfait. <i lang="nl">praten, praatte, gepraat</i> ; <i lang="nl">branden, brandde, gebrand</i>.</span></li>
<li><b>Pas de ge- après be-, ge-, her-, ont-, ver-</b><span><i lang="nl">verhuizen, verhuisde, verhuisd</i>.</span></li>
<li><b>x se prononce ks</b><span>Le dernier son est s, donc -te. <i lang="nl">faxen, faxte, gefaxt</i>.</span></li>
</ul></details>
<p class="small">Cette règle ne vaut pas pour les verbes irréguliers des cartes.</p>`,
en:`<h2>Regular verbs<br>&#8209;te or &#8209;de?</h2>
<p class="mnemo" role="img" aria-label="SoFTKeTCHuP"><b>S</b>o<b>F</b><b>T</b><b>K</b>e<b>T</b><b>CH</b>u<b>P</b></p>
<p>Remove <b>-en</b> from the infinitive and listen to the last sound. Only the consonants of SoFTKeTCHuP count: s, f, t, k, ch, p.</p>
<dl class="left">
<div><dt><b>The sound is in it</b>-te(n), ge-…-t</dt><dd lang="nl">werken<br>werkte, gewerkt</dd></div>
<div><dt><b>The sound is not in it</b>-de(n), ge-…-d</dt><dd lang="nl">wonen<br>woonde, gewoond</dd></div>
</dl>
<details><summary>Pitfalls</summary><ul class="traps">
<li><b>v and z become f and s in spelling</b><span>Start from the infinitive: v and z are not in the word, so -de. <i lang="nl">leven, leefde, geleefd</i>; <i lang="nl">reizen, reisde, gereisd</i>.</span></li>
<li><b>Stem ending in t or d</b><span>The consonant doubles in the simple past, never at the end of the perfect. <i lang="nl">praten, praatte, gepraat</i>; <i lang="nl">branden, brandde, gebrand</i>.</span></li>
<li><b>No ge- after be-, ge-, her-, ont-, ver-</b><span><i lang="nl">verhuizen, verhuisde, verhuisd</i>.</span></li>
<li><b>x is pronounced ks</b><span>The last sound is s, so -te. <i lang="nl">faxen, faxte, gefaxt</i>.</span></li>
</ul></details>
<p class="small">This rule does not apply to the irregular verbs on the cards.</p>`},
  list({status}){return ["-te","-de"].map(x=>`<div class="panel group"><h2 lang="nl">${x}</h2><ul>${R.filter(r=>end(r)===x).map(r=>`<li><div class="duo"><b lang="nl">${r[0]}</b><em>${status(r[0])}</em></div><span lang="nl">${r[1]}, ${r[2]}</span></li>`).join("")}</ul></div>`).join("")}
});
}
