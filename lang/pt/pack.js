(function(){
'use strict';
var pack={
  "code": "pt",
  "name": "Portuguese",
  "shortTitle": "PT Vocab",
  "nativeName": "Português",
  "exampleWord": "cidade",
  "exampleReading": "see-DAH-jee",
  "greeting": "Olá",
  "flag": "🇧🇷",
  "columnCode": "PT",
  "readingLabel": "Pronunciation",
  "filePrefix": "portuguese",
  "timeLabel": "Brazil",
  "storagePrefix": "ptv_",
  "legacyStoragePrefix": "pv_",
  "wordField": "portuguese",
  "translationCode": "pt",
  "speechCode": "pt-BR",
  "ttsCode": "pt-BR",
  "offsetHours": -3,
  "defaultFont": "'Noto Sans',system-ui,sans-serif",
  "backendUrl": "https://script.google.com/macros/s/AKfycbz6Rk_xG3_Zx3AwLla7-fpJeAaQgfdvLOXq3laxW6aNXs5_mwg0syWHl9SZJBkfzad4/exec",
  "retiredBackendUrls": [
    "https://script.google.com/macros/s/AKfycbwD6nCUsP9QlWZESd9PwRqE0yzIqaLjzyVvVd2TJ9pYFCS2ewHNz3ZjPFWHxGJZQFRR/exec",
    "https://script.google.com/macros/s/AKfycbyctKUEBkqhhlHCZzc9Vrxz6IQZkvS_K9fQRmJJnEEkfxadhyzlTzH4FU9Kul79wABY/exec",
    "https://script.google.com/macros/s/AKfycbxm7GDeGyxnONns9Hlc6YRabheOo7UJw70HPMWaSmhS87nXx_88kvgL31Eha62RB3pK/exec",
    "https://script.google.com/macros/s/AKfycbx0F8soPyh9VsDiouXH5kUHdwG4nZ57k9bd6ajyHCK1aoWB6MhJeH3sDUfbL_mc5cOf/exec",
    "https://script.google.com/macros/s/AKfycbyElkBingyl3D1uEg6_Io4oNcQfm_8m862m8O_nGEam5-AMX6ET4eza2Wk1QDbbI0mm/exec"
  ],
  "abi": 1,
  "version": "9.2.0",
  "coreVersion": "9.2.0",
  "changelogUrl": "",
  "sources": [
    "google",
    "mymemory",
    "lingva",
    "wiktionary"
  ],
  "lingvaHosts": [
    "https://lingva.lunar.icu",
    "https://translate.plausibility.cloud"
  ],
  "features": {
    "shorthand": false,
    "conjugation": true
  },
  "text": {
    "text4": "portuguese-notes-",
    "text5": "No Portuguese text to speak.",
    "text6": " Portuguese words ✓",
    "text7": "Hear Portuguese",
    "text8": "Type an English or Portuguese word first.",
    "text9": "Portuguese → English",
    "text10": "English → Portuguese",
    "text11": "portuguese-vocab-backup-",
    "text12": "<div class=\"fc-hint\">Tap to reveal Portuguese</div>",
    "text13": "📊 Portuguese Vocab — Learning Report",
    "text14": " (Brazil time)",
    "text15": "portuguese-vocab-report-",
    "text16": "Portuguese",
    "text17": "<div class=\"tn-cell\"><span class=\"tn-lbl\">Portuguese</span><span class=\"tn-val kh\">",
    "text18": "\" title=\"Hear the Portuguese\">🔊</button><div class=\"sc-ro\">",
    "text19": "Missing \"English\" or \"Portuguese\" header.",
    "text20": "Pronunciation",
    "text21": "portuguese-vocab-",
    "text22": "<span style=\"font-size:.68rem;color:var(--dim);display:block;margin-bottom:6px\">Type the Portuguese:</span>",
    "text23": "Type Portuguese…",
    "text24": "ℹ No Portuguese saved for this word.",
    "text25": "<span style=\"font-size:.68rem;color:var(--dim);display:block;margin-bottom:6px\">Tap “Hear” then spell the Portuguese word:</span>",
    "text26": "<span style=\"font-size:.68rem;color:var(--dim);display:block;margin-bottom:6px\">Spell the Portuguese word you heard:</span>",
    "text27": "Portuguese Vocabulary"
  },
  "referenceHtml": "  <div id=\"page-ref\" class=\"page\">\n    <div class=\"ref-wrap\">\n      <h2>📚 Brazilian Portuguese Reference</h2>\n      <div class=\"ref-section\">\n        <h3>Pronunciation Guide</h3>\n        <div class=\"ref-phonetic-grid\" id=\"ref-phonetic-grid\"></div>\n        <div class=\"ref-note\">Tip: Tap any card below to hear it spoken in Brazilian Portuguese.</div>\n      </div>\n      <div class=\"ref-section\">\n        <h3>Diacritics Explained — Brazilian Portuguese</h3>\n        <div class=\"ref-note\">Accents mark stress, vowel quality, or nasal pronunciation; accented and unaccented spellings can also distinguish words, such as avó and avô. Tap a card to hear an example.</div>\n        <div class=\"diac-list\" id=\"ref-diacritics\"></div>\n      </div>\n      <div class=\"ref-section\">\n        <h3>Numbers</h3>\n        <div class=\"ref-num-grid\" id=\"ref-numbers\"></div>\n        <div class=\"ref-note\">Note: 1 and 2 change with gender (um/uma, dois/duas). From 200 up, hundreds also agree: duzentas mulheres, duzentos homens. Use \"e\" between parts: 1.234 = mil duzentos e trinta e quatro.</div>\n      </div>\n      <div class=\"ref-section\">\n        <h3>Conjugation Reference</h3>\n        <div class=\"ref-note\">Regular verb endings for the three Brazilian Portuguese verb families. Drop the -ar / -er / -ir from the infinitive and add the ending below.</div>\n        <div class=\"conj-table-wrap\">\n          <table class=\"vowel-table conj-table\">\n            <thead>\n              <tr>\n                <th>Ending</th>\n                <th>Tense</th>\n                <th>eu</th>\n                <th>ele/você</th>\n                <th>nós</th>\n                <th>eles/vocês</th>\n                <th>Form</th>\n              </tr>\n            </thead>\n            <tbody id=\"conj-table-body\"></tbody>\n          </table>\n        </div>\n      </div>\n<div class=\"ref-section\"><h3>Six-person verb tables</h3><label>Verb <select id=\"conj-ref-verb\" onchange=\"renderConjReference()\"><option value=\"falar\">falar</option><option value=\"comer\">comer</option><option value=\"partir\">partir</option><option value=\"ser\">ser</option><option value=\"estar\">estar</option><option value=\"ter\">ter</option><option value=\"ir\">ir</option><option value=\"fazer\">fazer</option><option value=\"poder\">poder</option><option value=\"querer\">querer</option><option value=\"dizer\">dizer</option><option value=\"saber\">saber</option><option value=\"ver\">ver</option><option value=\"dar\">dar</option><option value=\"vir\">vir</option><option value=\"pôr\">pôr</option><option value=\"haver\">haver</option><option value=\"trazer\">trazer</option><option value=\"ouvir\">ouvir</option><option value=\"pedir\">pedir</option><option value=\"sentir\">sentir</option><option value=\"dormir\">dormir</option><option value=\"seguir\">seguir</option><option value=\"conseguir\">conseguir</option><option value=\"preferir\">preferir</option><option value=\"servir\">servir</option><option value=\"perder\">perder</option><option value=\"valer\">valer</option><option value=\"caber\">caber</option><option value=\"crer\">crer</option><option value=\"ler\">ler</option><option value=\"rir\">rir</option><option value=\"sair\">sair</option><option value=\"cair\">cair</option><option value=\"subir\">subir</option><option value=\"fugir\">fugir</option><option value=\"mentir\">mentir</option><option value=\"vestir\">vestir</option><option value=\"medir\">medir</option><option value=\"repetir\">repetir</option><option value=\"cobrir\">cobrir</option><option value=\"descobrir\">descobrir</option><option value=\"abrir\">abrir</option><option value=\"escrever\">escrever</option><option value=\"morrer\">morrer</option><option value=\"manter\">manter</option><option value=\"conter\">conter</option><option value=\"obter\">obter</option><option value=\"deter\">deter</option><option value=\"propor\">propor</option><option value=\"supor\">supor</option><option value=\"compor\">compor</option><option value=\"prever\">prever</option></select></label><div class=\"conj-table-wrap\"><table class=\"vowel-table conj-table\"><thead><tr><th>Form</th><th>eu</th><th>tu (archaic)</th><th>ele / você / a gente / Maria</th><th>nós</th><th>vós (archaic)</th><th>eles / os cachorros</th></tr></thead><tbody id=\"conj-full-table-body\"></tbody></table></div></div>      <div class=\"ref-section\">\n        <h3>Essential Phrases</h3>\n        <table class=\"vowel-table\">\n          <thead>\n            <tr>\n              <th>Portuguese</th>\n              <th>Pronunciation</th>\n              <th>English</th>\n            </tr>\n          </thead>\n          <tbody id=\"ref-phrases\"></tbody>\n        </table>\n      </div>\n    </div>\n  </div>\n\n",
  "fontOptions": "            <option value=\"'Noto Sans',system-ui,sans-serif\">Noto Sans</option>\n            <option value=\"'Noto Serif',serif\">Noto Serif</option>\n            <option value=\"Georgia,serif\">Georgia</option>\n            <option value=\"'Times New Roman',Times,serif\">Times New Roman</option>\n            <option value=\"Verdana,Geneva,sans-serif\">Verdana</option>\n<option value=\"'Atkinson Hyperlegible','Noto Sans',sans-serif\">Atkinson Hyperlegible</option>\n",
  "csvSample": "            <tr>\n              <td>water</td>\n              <td class=\"pt\">água</td>\n              <td>AH-gwah</td>\n              <td>drinking water</td>\n            </tr>\n            <tr>\n              <td>house</td>\n              <td class=\"pt\">casa</td>\n              <td>KAH-zah</td>\n              <td></td>\n            </tr>\n            <tr>\n              <td>country</td>\n              <td class=\"pt\">país</td>\n              <td>pah-EES</td>\n              <td>also means homeland</td>\n            </tr>",
  "studyPresets": [
    {
      "id": "__diac__",
      "label": "🔤 Diacritics"
    },
    {
      "id": "__nums__",
      "label": "🔢 Numbers (0–100)"
    }
  ]
};

 var ctx;
 function el(id){return document.getElementById(id);}
 function esc(value){return String(value||'').replace(/[&<>"']/g,function(ch){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch];});}
 function speakKhmer(text){ctx.speak(text);}
 function speakPortuguese(text){ctx.speak(text);}
 function answerMatch(a,b){return ctx.answerMatch(a,b);}
 function dictNorm(s){return String(s||'').normalize('NFKC').trim().toLowerCase().replace(/\s+/g,' ');}
 var allRows=[];function getWordCategories(r){return Array.isArray(r.category)?r.category:String(r.category||'').split(',');}
 function dictIsKhmer(s){return pack.detectLanguage(s);}
 function normSearch(s){return dictNorm(s);}
 function fuzzySubseq(q,s){var i=0;for(var ch of s)if(ch===q[i])i++;return i===q.length;}
 function _srchClear(a,b){ctx.clearSearch(a,b);}
    function buildReferencePages() {
            var nums = [
        { pt: 'zero', word: '', n: '0' },
        { pt: 'um / uma', word: '', n: '1' },
        { pt: 'dois / duas', word: '', n: '2' },
        { pt: 'três', word: '', n: '3' },
        { pt: 'quatro', word: '', n: '4' },
        { pt: 'cinco', word: '', n: '5' },
        { pt: 'seis', word: '', n: '6' },
        { pt: 'sete', word: '', n: '7' },
        { pt: 'oito', word: '', n: '8' },
        { pt: 'nove', word: '', n: '9' },
        { pt: 'dez', word: '', n: '10' },
        { pt: 'vinte', word: '', n: '20' },
        { pt: 'trinta', word: '', n: '30' },
        { pt: 'quarenta', word: '', n: '40' },
        { pt: 'cinquenta', word: '', n: '50' },
        { pt: 'sessenta', word: '', n: '60' },
        { pt: 'setenta', word: '', n: '70' },
        { pt: 'oitenta', word: '', n: '80' },
        { pt: 'noventa', word: '', n: '90' },
        { pt: 'cem / cento', word: '', n: '100' },
        { pt: 'duzentos / duzentas', word: '', n: '200' },
        { pt: 'trezentos / trezentas', word: '', n: '300' },
        { pt: 'quatrocentos', word: '', n: '400' },
        { pt: 'quinhentos', word: '', n: '500' },
        { pt: 'seiscentos', word: '', n: '600' },
        { pt: 'setecentos', word: '', n: '700' },
        { pt: 'oitocentos', word: '', n: '800' },
        { pt: 'novecentos', word: '', n: '900' },
        { pt: 'mil', word: '', n: '1.000' },
        { pt: 'dois mil', word: '', n: '2.000' },
        { pt: 'dez mil', word: '', n: '10.000' },
        { pt: 'cem mil', word: '', n: '100.000' },
        { pt: 'um milh\u00E3o', word: '', n: '1.000.000' },
        { pt: 'dois milh\u00F5es', word: '', n: '2.000.000' },
        { pt: 'um bilh\u00E3o', word: '', n: '1.000.000.000' }
      ];
      var diacritics = [
        { mark: '\u00E1 \u00E9 \u00ED \u00F3 \u00FA', name: 'Acute (acento agudo)', what: 'Marks the stressed syllable and makes the vowel open.', ex: 'caf\u00E9, \u00E1gua, a\u00ED, av\u00F3, \u00FAltimo', speak: 'caf\u00E9' },
        { mark: '\u00E2 \u00EA \u00F4', name: 'Circumflex (acento circunflexo)', what: 'Marks the stressed syllable and makes the vowel closed (tighter, higher).', ex: 'p\u00EA-ssego, av\u00F4, c\u00E2mera', speak: 'av\u00F4' },
        { mark: '\u00E3 \u00F5', name: 'Tilde (til)', what: 'Nasalises the vowel \u2014 air goes through the nose. Very common in Brazil.', ex: 'p\u00E3o, m\u00E3e, irm\u00E3o, li\u00E7\u00F5es', speak: 'p\u00E3o' },
        { mark: '\u00E0', name: 'Grave (acento grave)', what: 'Only used for the crasis: the preposition "a" merged with the article "a".', ex: 'Vou \u00E0 praia (a + a)', speak: 'Vou \u00E0 praia' },
        { mark: '\u00E7', name: 'Cedilla (cedilha)', what: 'Makes "c" sound like a sharp "s" before a, o, u. Never used before e or i.', ex: 'a\u00E7\u00FAcar, cora\u00E7\u00E3o, come\u00E7ar', speak: 'cora\u00E7\u00E3o' },
        { mark: '\u00FC / \u00E4 (retired)', name: 'Diaeresis (trema)', what: 'Removed by the 2009 spelling reform \u2014 you will only see it in old texts and foreign names.', ex: 'lingui\u00E7a (formerly ling\u00FCi\u00E7a)', speak: 'lingui\u00E7a' },
        { mark: 'Stress rule', name: 'When no accent appears', what: 'Words ending in a, e, o, em, ens stress the second-to-last syllable; words ending in i, u, l, r, z, im, um, \u00E3o stress the last one. An accent is written whenever a word breaks that pattern.', ex: 'casa (CA-sa) vs. papel (pa-PEL) vs. l\u00E1pis (L\u00C1-pis)', speak: 'l\u00E1pis' }
      ];
      var conjRows = [
        ['-ar', 'Present', 'o', 'a', 'amos', 'am', '-'],
        ['-ar', 'Preterite', 'ei', 'ou', 'amos', 'aram', '-'],
        ['-ar', 'Imperfect', 'ava', 'ava', '\u00E1vamos', 'avam', '-'],
        ['-ar', 'Future', 'arei', 'ar\u00E1', 'aremos', 'ar\u00E3o', '-'],
        ['-ar', 'Conditional', 'aria', 'aria', 'ar\u00EDamos', 'ariam', '-'],
        ['-ar', 'Pres Subj', 'e', 'e', 'emos', 'em', '-'],
        ['-ar', 'Imp Subj', 'asse', 'asse', '\u00E1ssemos', 'assem', '-'],
        ['-ar', 'Imperative', '-', 'e', 'emos', 'em', 'voc\u00EA'],
        ['-ar', 'Gerund', '-', '-', '-', '-', 'ando'],
        ['-ar', 'Participle', '-', '-', '-', '-', 'ado'],
        ['-er', 'Present', 'o', 'e', 'emos', 'em', '-'],
        ['-er', 'Preterite', 'i', 'eu', 'emos', 'eram', '-'],
        ['-er', 'Imperfect', 'ia', 'ia', '\u00EDamos', 'iam', '-'],
        ['-er', 'Future', 'erei', 'er\u00E1', 'eremos', 'er\u00E3o', '-'],
        ['-er', 'Conditional', 'eria', 'eria', 'er\u00EDamos', 'eriam', '-'],
        ['-er', 'Pres Subj', 'a', 'a', 'amos', 'am', '-'],
        ['-er', 'Imp Subj', 'esse', 'esse', '\u00EAssemos', 'essem', '-'],
        ['-er', 'Imperative', '-', 'a', 'amos', 'am', 'voc\u00EA'],
        ['-er', 'Gerund', '-', '-', '-', '-', 'endo'],
        ['-er', 'Participle', '-', '-', '-', '-', 'ido'],
        ['-ir', 'Present', 'o', 'e', 'imos', 'em', '-'],
        ['-ir', 'Preterite', 'i', 'iu', 'imos', 'iram', '-'],
        ['-ir', 'Imperfect', 'ia', 'ia', '\u00EDamos', 'iam', '-'],
        ['-ir', 'Future', 'irei', 'ir\u00E1', 'iremos', 'ir\u00E3o', '-'],
        ['-ir', 'Conditional', 'iria', 'iria', '\u00EDamos', 'iriam', '-'],
        ['-ir', 'Pres Subj', 'a', 'a', 'amos', 'am', '-'],
        ['-ir', 'Imp Subj', 'isse', 'isse', '\u00EDssemos', 'issem', '-'],
        ['-ir', 'Imperative', '-', 'a', 'amos', 'am', 'voc\u00EA'],
        ['-ir', 'Gerund', '-', '-', '-', '-', 'indo'],
        ['-ir', 'Participle', '-', '-', '-', '-', 'ido']
      ];
            var phrases = [
        { pt: 'Olá', ro: 'oh-LAH', en: 'Hello (informal)' },
        { pt: 'Oi', ro: 'oy', en: 'Hi' },
        { pt: 'Bom dia', ro: 'bohn JEE-ah', en: 'Good morning' },
        { pt: 'Boa tarde', ro: 'BOH-ah TAR-jee', en: 'Good afternoon' },
        { pt: 'Boa noite', ro: 'BOH-ah NOY-chee', en: 'Good night' },
        { pt: 'Obrigado / Obrigada', ro: 'oh-bree-GAH-doo', en: 'Thank you (m/f)' },
        { pt: 'De nada', ro: 'jee NAH-dah', en: "You're welcome" },
        { pt: 'Com licença', ro: 'cohn lee-SEN-sah', en: 'Excuse me' },
        { pt: 'Desculpe', ro: 'jehs-KOOL-pee', en: 'Sorry' },
        { pt: 'Sim', ro: 'seen', en: 'Yes' },
        { pt: 'Não', ro: 'nownh', en: 'No' },
        { pt: 'Não entendo', ro: 'nownh en-TEN-doo', en: "I don't understand" },
        { pt: 'Quanto custa?', ro: 'KWAHN-too KOOS-tah', en: 'How much?' },
        { pt: 'Aqui', ro: 'ah-KEE', en: 'Here' },
        { pt: 'Lá', ro: 'lah', en: 'There' },
        { pt: 'Tchau', ro: 'chow', en: 'Bye (informal)' },
        { pt: 'Até logo', ro: 'ah-TEH LOH-goo', en: 'See you later' }
      ];
            var phoneticGroups = [
        {
          header: 'Vowels',
          rows: [
            { sym: 'a', sound: 'ah', ex: 'like "f*a*ther" — "casa"' },
            { sym: 'e', sound: 'eh/ay', ex: 'open: "b*e*d" / closed: "d*ay*"' },
            { sym: 'i', sound: 'ee', ex: 'like "f*ee*t" — "dia"' },
            { sym: 'o', sound: 'oh/aw', ex: 'open: "l*aw*" / closed: "b*oa*t"' },
            { sym: 'u', sound: 'oo', ex: 'like "b*oo*t" — "uva"' }
          ]
        },
        {
          header: 'Nasal Vowels',
          rows: [
            { sym: 'ã', sound: 'ahn~', ex: '"irmã" — "a" with nasal hum' },
            { sym: 'ão', sound: 'own~', ex: '"pão" — nasalized "own"' },
            { sym: 'ãe', sound: 'eye~', ex: '"mãe" — nasalized "eye"' },
            { sym: 'em / en', sound: 'en~', ex: '"bem" — nasalized "en"' },
            { sym: 'im / in', sound: 'een~', ex: '"sim" — nasalized "ee"' }
          ]
        },
        {
          header: 'Special Consonants',
          rows: [
            { sym: 'lh', sound: 'ly', ex: '"filho" — like "mil*lion*"' },
            { sym: 'nh', sound: 'ny', ex: '"banho" — like "ca*ny*on"' },
            { sym: 'rr', sound: 'h', ex: '"carro" — like "h" (BR Portuguese)' },
            { sym: 'ç', sound: 's', ex: '"ç" = always sharp "s" — "açúcar"' },
            { sym: 'x', sound: 'sh/s', ex: '"xícara" = sh / "máximo" = ss' }
          ]
        },
        {
          header: 'BR Softening (São Paulo)',
          rows: [
            { sym: 't + i/e', sound: 'ch', ex: '"tia" → "CHIA" in São Paulo' },
            { sym: 'd + i/e', sound: 'j', ex: '"dia" → "JIA" in São Paulo' },
            { sym: 'r (initial)', sound: 'h', ex: '"rio" → "HEE-oo" in BR' },
            { sym: 'r (middle)', sound: 'r', ex: '"caro" → soft flap "r"' }
          ]
        }
      ];
      window._refNums = nums;
      window._refDiac = diacritics;
      window._conjRows = conjRows;
      var dl = el('ref-diacritics');
      if (dl) {
        dl.innerHTML = '';
        diacritics.forEach(function(d) {
          var card = document.createElement('div');
          card.className = 'diac-card';
          card.innerHTML = '<div class="diac-mark pt">' + esc(d.mark) + '</div>' +
            '<div class="diac-body"><div class="diac-name">' + esc(d.name) + '</div>' +
            '<div class="diac-what">' + esc(d.what) + '</div>' +
            '<div class="diac-ex pt">' + esc(d.ex) + '</div></div>';
          (function(txt) {
            card.addEventListener('click', function() {
              if (txt) speakPortuguese(txt);
            });
          })(d.speak);
          card.title = 'Tap to hear an example';
          dl.appendChild(card);
        });
      }
      var ctb = el('conj-table-body');
      if (ctb) {
        ctb.innerHTML = '';
        conjRows.forEach(function(row) {
          var tr = document.createElement('tr');
          tr.innerHTML = '<td class="vt-ro">' + esc(row[0]) + '</td><td class="vt-ro">' + esc(row[1]) + '</td>' +
            '<td class="vt-pt pt">' + esc(row[2]) + '</td><td class="vt-pt pt">' + esc(row[3]) + '</td>' +
            '<td class="vt-pt pt">' + esc(row[4]) + '</td><td class="vt-pt pt">' + esc(row[5]) + '</td>' +
            '<td class="vt-ro">' + esc(row[6]) + '</td>';
          ctb.appendChild(tr);
        });
      }
      renderConjReference();
      var pg = el('ref-phonetic-grid');
      if (pg) {
        pg.innerHTML = '';
        phoneticGroups.forEach(function(grp) {
          var card = document.createElement('div');
          card.className = 'ref-phonetic-card';
          var rowsHtml = grp.rows.map(function(r, idx) {
            return '<div class="rpc-row clickable" data-row="' + idx + '" title="Tap to hear example"><span class="rpc-sym pt">' + r.sym + '</span><span class="rpc-sound">' + r.sound + '</span><span class="rpc-ex">' + esc(r.ex) + '</span></div>';
          }).join('');
          card.innerHTML = '<div class="rpc-header">' + esc(grp.header) + '</div>' + rowsHtml;
          var rowEls = card.querySelectorAll('.rpc-row');
          rowEls.forEach(function(rel, i) {
            rel.style.cursor = 'pointer';
            rel.addEventListener('click', function() {
              var rowData = grp.rows[i];
              var matchEx = rowData.ex.match(/"([^"]+)"/);
              var wordToSpeak = matchEx ? matchEx[1] : (rowData.sym.length <= 3 ? rowData.sym : '');
              if (wordToSpeak) speakPortuguese(wordToSpeak);
            });
          });
          pg.appendChild(card);
        });
      }
      var ng = el('ref-numbers');
      if (ng) {
        ng.innerHTML = '';
        nums.forEach(function(n) {
          var card = document.createElement('div');
          card.className = 'ref-card';
          card.innerHTML = '<div class="ref-pt pt">' + n.pt + '</div>' + (n.word ? '<div class="ref-word">' + n.word + '</div>' : '') + '<div class="ref-ro">' + n.n + '</div>';
          (function(item) {
            card.addEventListener('click', function() {
              var cleanPt = (item.speak || item.pt || '').split('/')[0].trim();
              speakPortuguese(cleanPt);
            });
          })(n);
          card.title = 'Tap to hear';
          ng.appendChild(card);
        });
      }
      var pb = el('ref-phrases');
      if (pb) {
        pb.innerHTML = '';
        phrases.forEach(function(p) {
          var tr = document.createElement('tr');
          tr.style.cursor = 'pointer';
          tr.title = 'Tap to hear phrase';
          tr.innerHTML = '<td class="vt-pt pt" style="min-width:120px">' + p.pt + ' 🔊</td><td class="vt-ro">' + p.ro + '</td><td class="vt-ex">' + esc(p.en) + '</td>';
          tr.addEventListener('click', function() {
            var cleanText = p.pt.split('/')[0].trim();
            speakPortuguese(cleanText);
          });
          pb.appendChild(tr);
        });
      }
    }

    // Original app-authored practice examples, not copied from an external corpus.
    var CONTEXT_PRACTICE = [
      {verb:'falar',person:'eu',tense:'Present',answer:'falo',sentence:'Eu ___ português todos os dias.',english:'I speak Portuguese every day.'},
      {verb:'estudar',person:'nós',tense:'Present',answer:'estudamos',sentence:'Nós ___ juntos à noite.',english:'We study together at night.'},
      {verb:'comer',person:'você',tense:'Present',answer:'come',sentence:'Você ___ arroz no almoço.',english:'You eat rice at lunch.'},
      {verb:'abrir',person:'eles',tense:'Present',answer:'abrem',sentence:'Eles ___ a loja às oito.',english:'They open the shop at eight.'},
      {verb:'trabalhar',person:'eu',tense:'Preterite',answer:'trabalhei',sentence:'Ontem eu ___ em casa.',english:'Yesterday I worked at home.'},
      {verb:'beber',person:'nós',tense:'Preterite',answer:'bebemos',sentence:'Ontem nós ___ água depois da caminhada.',english:'Yesterday we drank water after the walk.'},
      {verb:'morar',person:'eu',tense:'Imperfect',answer:'morava',sentence:'Quando era criança, eu ___ perto da escola.',english:'When I was a child, I lived near the school.'},
      {verb:'aprender',person:'nós',tense:'Imperfect',answer:'aprendíamos',sentence:'Naquela época, nós ___ uma palavra por dia.',english:'At that time, we used to learn one word a day.'},
      {verb:'falar',person:'form',tense:'Gerund',answer:'falando',sentence:'Ela está ___ com a professora.',english:'She is speaking with the teacher.'},
      {verb:'estudar',person:'form',tense:'Participle',answer:'estudado',sentence:'Eu tenho ___ bastante esta semana.',english:'I have been studying a lot this week.'},
      {verb:'viajar',person:'você',tense:'Present',answer:'viaja',sentence:'Você ___ de ônibus para o trabalho.',english:'You travel to work by bus.'},
      {verb:'vender',person:'eles',tense:'Present',answer:'vendem',sentence:'Eles ___ frutas na feira.',english:'They sell fruit at the market.'},
      {verb:'dividir',person:'nós',tense:'Present',answer:'dividimos',sentence:'Nós ___ a conta do almoço.',english:'We split the lunch bill.'},
      {verb:'cozinhar',person:'ela',tense:'Preterite',answer:'cozinhou',sentence:'Ontem ela ___ feijão para a família.',english:'Yesterday she cooked beans for the family.'},
      {verb:'comer',person:'eu',tense:'Preterite',answer:'comi',sentence:'Eu ___ uma maçã depois do almoço.',english:'I ate an apple after lunch.'},
      {verb:'aprender',person:'vocês',tense:'Preterite',answer:'aprenderam',sentence:'Vocês ___ três palavras ontem.',english:'You learned three words yesterday.'},
      {verb:'abrir',person:'eu',tense:'Preterite',answer:'abri',sentence:'Eu ___ a janela de manhã.',english:'I opened the window in the morning.'},
      {verb:'partir',person:'eles',tense:'Preterite',answer:'partiram',sentence:'Eles ___ cedo para a viagem.',english:'They left early for the trip.'},
      {verb:'estudar',person:'nós',tense:'Imperfect',answer:'estudávamos',sentence:'Quando éramos crianças, nós ___ na mesma escola.',english:'When we were children, we studied at the same school.'},
      {verb:'beber',person:'ela',tense:'Imperfect',answer:'bebia',sentence:'Ela ___ chá todas as tardes.',english:'She used to drink tea every afternoon.'},
      {verb:'abrir',person:'nós',tense:'Imperfect',answer:'abríamos',sentence:'Naquela época, nós ___ a loja às sete.',english:'At that time, we used to open the shop at seven.'},
      {verb:'dividir',person:'eles',tense:'Imperfect',answer:'dividiam',sentence:'Eles ___ o quarto quando eram pequenos.',english:'They shared a room when they were little.'},
      {verb:'comer',person:'form',tense:'Gerund',answer:'comendo',sentence:'Nós estamos ___ juntos agora.',english:'We are eating together now.'},
      {verb:'abrir',person:'form',tense:'Gerund',answer:'abrindo',sentence:'Ele está ___ a porta para a professora.',english:'He is opening the door for the teacher.'},
      {verb:'beber',person:'form',tense:'Participle',answer:'bebido',sentence:'Eu já tinha ___ água antes da caminhada.',english:'I had already drunk water before the walk.'},
      {verb:'partir',person:'form',tense:'Participle',answer:'partido',sentence:'Eles já tinham ___ quando eu cheguei.',english:'They had already left when I arrived.'}
    ];
    pack.conjugationPractice = CONTEXT_PRACTICE;
    pack.conjugationProvenance = {source:'Original app-authored examples',license:'Original project content; no third-party corpus',scope:'Brazilian Portuguese regular verbs; examples require language review'};
    var PT_IRREGULAR_VERBS = {
  "ser": {
    "english": "be",
    "present": [
      "sou",
      "és",
      "é",
      "somos",
      "sois",
      "são"
    ],
    "preterite": [
      "fui",
      "foste",
      "foi",
      "fomos",
      "fostes",
      "foram"
    ],
    "imperfect": [
      "era",
      "eras",
      "era",
      "éramos",
      "éreis",
      "eram"
    ],
    "future": [
      "serei",
      "serás",
      "será",
      "seremos",
      "sereis",
      "serão"
    ],
    "gerund": "sendo",
    "participle": "sido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/ser.json",
      "wiktionary": "https://en.wiktionary.org/?curid=36922#Portuguese",
      "sha256": "e44da7b7ff33febdaaf8fd0ee98791223d7454320b1e0a242e6c3498fb0e589c"
    },
    "compoundPast": [
      "tenho sido",
      "tens sido",
      "tem sido",
      "temos sido",
      "tendes sido",
      "têm sido"
    ],
    "informalFuture": [
      "vou ser",
      "vais ser",
      "vai ser",
      "vamos ser",
      "ides ser",
      "vão ser"
    ]
  },
  "estar": {
    "english": "be",
    "present": [
      "estou",
      "estás",
      "está",
      "estamos",
      "estais",
      "estão"
    ],
    "preterite": [
      "estive",
      "estiveste",
      "esteve",
      "estivemos",
      "estivestes",
      "estiveram"
    ],
    "imperfect": [
      "estava",
      "estavas",
      "estava",
      "estávamos",
      "estáveis",
      "estavam"
    ],
    "future": [
      "estarei",
      "estarás",
      "estará",
      "estaremos",
      "estareis",
      "estarão"
    ],
    "gerund": "estando",
    "participle": "estado",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/e/estar.json",
      "wiktionary": "https://en.wiktionary.org/?curid=1978#Portuguese",
      "sha256": "4add18726b9ad681724cce1d4fce7788aa63bae87aa0d1ee5bddfd6a62940e42"
    },
    "compoundPast": [
      "tenho estado",
      "tens estado",
      "tem estado",
      "temos estado",
      "tendes estado",
      "têm estado"
    ],
    "informalFuture": [
      "vou estar",
      "vais estar",
      "vai estar",
      "vamos estar",
      "ides estar",
      "vão estar"
    ]
  },
  "ter": {
    "english": "have",
    "present": [
      "tenho",
      "tens",
      "tem",
      "temos",
      "tendes",
      "têm"
    ],
    "preterite": [
      "tive",
      "tiveste",
      "teve",
      "tivemos",
      "tivestes",
      "tiveram"
    ],
    "imperfect": [
      "tinha",
      "tinhas",
      "tinha",
      "tínhamos",
      "tínheis",
      "tinham"
    ],
    "future": [
      "terei",
      "terás",
      "terá",
      "teremos",
      "tereis",
      "terão"
    ],
    "gerund": "tendo",
    "participle": "tido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/t/ter.json",
      "wiktionary": "https://en.wiktionary.org/?curid=40045#Portuguese",
      "sha256": "4884321447bfdcb24da98317a7d55661e433d159e6d47cd04214fab59c020fb6"
    },
    "compoundPast": [
      "tenho tido",
      "tens tido",
      "tem tido",
      "temos tido",
      "tendes tido",
      "têm tido"
    ],
    "informalFuture": [
      "vou ter",
      "vais ter",
      "vai ter",
      "vamos ter",
      "ides ter",
      "vão ter"
    ]
  },
  "ir": {
    "english": "go",
    "present": [
      "vou",
      "vais",
      "vai",
      "vamos",
      "ides",
      "vão"
    ],
    "preterite": [
      "fui",
      "foste",
      "foi",
      "fomos",
      "fostes",
      "foram"
    ],
    "imperfect": [
      "ia",
      "ias",
      "ia",
      "íamos",
      "íeis",
      "iam"
    ],
    "future": [
      "irei",
      "irás",
      "irá",
      "iremos",
      "ireis",
      "irão"
    ],
    "gerund": "indo",
    "participle": "ido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/i/ir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=8364#Portuguese",
      "sha256": "f1755227f102a2d5ef131a9d1c7a99f8f9defeb43df0dc863673a4c4b7ee3a2e"
    },
    "compoundPast": [
      "tenho ido",
      "tens ido",
      "tem ido",
      "temos ido",
      "tendes ido",
      "têm ido"
    ],
    "informalFuture": [
      "vou ir",
      "vais ir",
      "vai ir",
      "vamos ir",
      "ides ir",
      "vão ir"
    ]
  },
  "fazer": {
    "english": "do",
    "present": [
      "faço",
      "fazes",
      "faz",
      "fazemos",
      "fazeis",
      "fazem"
    ],
    "preterite": [
      "fiz",
      "fizeste",
      "fez",
      "fizemos",
      "fizestes",
      "fizeram"
    ],
    "imperfect": [
      "fazia",
      "fazias",
      "fazia",
      "fazíamos",
      "fazíeis",
      "faziam"
    ],
    "future": [
      "farei",
      "farás",
      "fará",
      "faremos",
      "fareis",
      "farão"
    ],
    "gerund": "fazendo",
    "participle": "feito",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/f/fazer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39838#Portuguese",
      "sha256": "b783052a25843e0011e144723a7c74c117d87b74eb20078ae5d67f825e13e730"
    },
    "compoundPast": [
      "tenho feito",
      "tens feito",
      "tem feito",
      "temos feito",
      "tendes feito",
      "têm feito"
    ],
    "informalFuture": [
      "vou fazer",
      "vais fazer",
      "vai fazer",
      "vamos fazer",
      "ides fazer",
      "vão fazer"
    ]
  },
  "poder": {
    "english": "be able to",
    "present": [
      "posso",
      "podes",
      "pode",
      "podemos",
      "podeis",
      "podem"
    ],
    "preterite": [
      "pude",
      "pudeste",
      "pôde",
      "pudemos",
      "pudestes",
      "puderam"
    ],
    "imperfect": [
      "podia",
      "podias",
      "podia",
      "podíamos",
      "podíeis",
      "podiam"
    ],
    "future": [
      "poderei",
      "poderás",
      "poderá",
      "poderemos",
      "podereis",
      "poderão"
    ],
    "gerund": "podendo",
    "participle": "podido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/poder.json",
      "wiktionary": "https://en.wiktionary.org/?curid=192487#Portuguese",
      "sha256": "a7f49aa32bbb535f0b7df700116dd02bd6ed1c18a301ab9493fe74a6459a1aa8"
    },
    "compoundPast": [
      "tenho podido",
      "tens podido",
      "tem podido",
      "temos podido",
      "tendes podido",
      "têm podido"
    ],
    "informalFuture": [
      "vou poder",
      "vais poder",
      "vai poder",
      "vamos poder",
      "ides poder",
      "vão poder"
    ]
  },
  "querer": {
    "english": "want",
    "present": [
      "quero",
      "queres",
      "quer",
      "queremos",
      "quereis",
      "querem"
    ],
    "preterite": [
      "quis",
      "quiseste",
      "quis",
      "quisemos",
      "quisestes",
      "quiseram"
    ],
    "imperfect": [
      "queria",
      "querias",
      "queria",
      "queríamos",
      "queríeis",
      "queriam"
    ],
    "future": [
      "quererei",
      "quererás",
      "quererá",
      "quereremos",
      "querereis",
      "quererão"
    ],
    "gerund": "querendo",
    "participle": "querido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/q/querer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=40044#Portuguese",
      "sha256": "933bb823b127e27b8bba7e36d171558abc5c3f7100b9ea976af3256b8f057a6b"
    },
    "compoundPast": [
      "tenho querido",
      "tens querido",
      "tem querido",
      "temos querido",
      "tendes querido",
      "têm querido"
    ],
    "informalFuture": [
      "vou querer",
      "vais querer",
      "vai querer",
      "vamos querer",
      "ides querer",
      "vão querer"
    ]
  },
  "dizer": {
    "english": "say",
    "present": [
      "digo",
      "dizes",
      "diz",
      "dizemos",
      "dizeis",
      "dizem"
    ],
    "preterite": [
      "disse",
      "disseste",
      "disse",
      "dissemos",
      "dissestes",
      "disseram"
    ],
    "imperfect": [
      "dizia",
      "dizias",
      "dizia",
      "dizíamos",
      "dizíeis",
      "diziam"
    ],
    "future": [
      "direi",
      "dirás",
      "dirá",
      "diremos",
      "direis",
      "dirão"
    ],
    "gerund": "dizendo",
    "participle": "dito",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/d/dizer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39837#Portuguese",
      "sha256": "bc910a8f7e13491be50dd36f63c03df020c6d0cdfe178f70f888f5c761fd3a2c"
    },
    "compoundPast": [
      "tenho dito",
      "tens dito",
      "tem dito",
      "temos dito",
      "tendes dito",
      "têm dito"
    ],
    "informalFuture": [
      "vou dizer",
      "vais dizer",
      "vai dizer",
      "vamos dizer",
      "ides dizer",
      "vão dizer"
    ]
  },
  "saber": {
    "english": "know",
    "present": [
      "sei",
      "sabes",
      "sabe",
      "sabemos",
      "sabeis",
      "sabem"
    ],
    "preterite": [
      "soube",
      "soubeste",
      "soube",
      "soubemos",
      "soubestes",
      "souberam"
    ],
    "imperfect": [
      "sabia",
      "sabias",
      "sabia",
      "sabíamos",
      "sabíeis",
      "sabiam"
    ],
    "future": [
      "saberei",
      "saberás",
      "saberá",
      "saberemos",
      "sabereis",
      "saberão"
    ],
    "gerund": "sabendo",
    "participle": "sabido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/saber.json",
      "wiktionary": "https://en.wiktionary.org/?curid=37828#Portuguese",
      "sha256": "afb6c24edeaf40172a597e4ed03c8cb122a0ee142d0427a9efeb5dcddb979ae5"
    },
    "compoundPast": [
      "tenho sabido",
      "tens sabido",
      "tem sabido",
      "temos sabido",
      "tendes sabido",
      "têm sabido"
    ],
    "informalFuture": [
      "vou saber",
      "vais saber",
      "vai saber",
      "vamos saber",
      "ides saber",
      "vão saber"
    ]
  },
  "ver": {
    "english": "see",
    "present": [
      "vejo",
      "vês",
      "vê",
      "vemos",
      "vedes",
      "veem"
    ],
    "preterite": [
      "vi",
      "viste",
      "viu",
      "vimos",
      "vistes",
      "viram"
    ],
    "imperfect": [
      "via",
      "vias",
      "via",
      "víamos",
      "víeis",
      "viam"
    ],
    "future": [
      "verei",
      "verás",
      "verá",
      "veremos",
      "vereis",
      "verão"
    ],
    "gerund": "vendo",
    "participle": "visto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/v/ver.json",
      "wiktionary": "https://en.wiktionary.org/?curid=5653#Portuguese",
      "sha256": "12652372e3743791e97dc73b37189fb9a808cee1d9e4f74f0e732bda94abe444"
    },
    "compoundPast": [
      "tenho visto",
      "tens visto",
      "tem visto",
      "temos visto",
      "tendes visto",
      "têm visto"
    ],
    "informalFuture": [
      "vou ver",
      "vais ver",
      "vai ver",
      "vamos ver",
      "ides ver",
      "vão ver"
    ]
  },
  "dar": {
    "english": "give",
    "present": [
      "dou",
      "dás",
      "dá",
      "damos",
      "dais",
      "dão"
    ],
    "preterite": [
      "dei",
      "deste",
      "deu",
      "demos",
      "destes",
      "deram"
    ],
    "imperfect": [
      "dava",
      "davas",
      "dava",
      "dávamos",
      "dáveis",
      "davam"
    ],
    "future": [
      "darei",
      "darás",
      "dará",
      "daremos",
      "dareis",
      "darão"
    ],
    "gerund": "dando",
    "participle": "dado",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/d/dar.json",
      "wiktionary": "https://en.wiktionary.org/?curid=3476#Portuguese",
      "sha256": "e87b27525bb94dd0dcfb09f6062e18be427f6b1fb1882b4bde39c19b938faa1e"
    },
    "compoundPast": [
      "tenho dado",
      "tens dado",
      "tem dado",
      "temos dado",
      "tendes dado",
      "têm dado"
    ],
    "informalFuture": [
      "vou dar",
      "vais dar",
      "vai dar",
      "vamos dar",
      "ides dar",
      "vão dar"
    ]
  },
  "vir": {
    "english": "come",
    "present": [
      "venho",
      "vens",
      "vem",
      "vimos",
      "vindes",
      "vêm"
    ],
    "preterite": [
      "vim",
      "vieste",
      "veio",
      "viemos",
      "viestes",
      "vieram"
    ],
    "imperfect": [
      "vinha",
      "vinhas",
      "vinha",
      "vínhamos",
      "vínheis",
      "vinham"
    ],
    "future": [
      "virei",
      "virás",
      "virá",
      "viremos",
      "vireis",
      "virão"
    ],
    "gerund": "vindo",
    "participle": "vindo",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/v/vir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=38605#Portuguese",
      "sha256": "0d547ad67817721ff1c7f3145c1178af02e4c8a2c4bf2dd085b12d95c875ca65"
    },
    "compoundPast": [
      "tenho vindo",
      "tens vindo",
      "tem vindo",
      "temos vindo",
      "tendes vindo",
      "têm vindo"
    ],
    "informalFuture": [
      "vou vir",
      "vais vir",
      "vai vir",
      "vamos vir",
      "ides vir",
      "vão vir"
    ]
  },
  "pôr": {
    "english": "put",
    "present": [
      "ponho",
      "pões",
      "põe",
      "pomos",
      "pondes",
      "põem"
    ],
    "preterite": [
      "pus",
      "puseste",
      "pôs",
      "pusemos",
      "pusestes",
      "puseram"
    ],
    "imperfect": [
      "punha",
      "punhas",
      "punha",
      "púnhamos",
      "púnheis",
      "punham"
    ],
    "future": [
      "porei",
      "porás",
      "porá",
      "poremos",
      "poreis",
      "porão"
    ],
    "gerund": "pondo",
    "participle": "posto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/p%C3%B4r.json",
      "wiktionary": "https://en.wiktionary.org/?curid=486121#Portuguese",
      "sha256": "82d00623e5f0e1e3cda04862823da4795c2c915ebb301233fdd2343cb16419ea"
    },
    "compoundPast": [
      "tenho posto",
      "tens posto",
      "tem posto",
      "temos posto",
      "tendes posto",
      "têm posto"
    ],
    "informalFuture": [
      "vou pôr",
      "vais pôr",
      "vai pôr",
      "vamos pôr",
      "ides pôr",
      "vão pôr"
    ]
  },
  "haver": {
    "english": "exist",
    "present": [
      "hei",
      "hás",
      "há",
      "havemos",
      "haveis",
      "hão"
    ],
    "preterite": [
      "houve",
      "houveste",
      "houve",
      "houvemos",
      "houvestes",
      "houveram"
    ],
    "imperfect": [
      "havia",
      "havias",
      "havia",
      "havíamos",
      "havíeis",
      "haviam"
    ],
    "future": [
      "haverei",
      "haverás",
      "haverá",
      "haveremos",
      "havereis",
      "haverão"
    ],
    "gerund": "havendo",
    "participle": "havido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/h/haver.json",
      "wiktionary": "https://en.wiktionary.org/?curid=55707#Portuguese",
      "sha256": "6188faaab3eed941df82e1e83d67444551401ddac783d8c6043eeab6d6908fd0"
    },
    "compoundPast": [
      "tenho havido",
      "tens havido",
      "tem havido",
      "temos havido",
      "tendes havido",
      "têm havido"
    ],
    "informalFuture": [
      "vou haver",
      "vais haver",
      "vai haver",
      "vamos haver",
      "ides haver",
      "vão haver"
    ]
  },
  "trazer": {
    "english": "bring",
    "present": [
      "trago",
      "trazes",
      "traz",
      "trazemos",
      "trazeis",
      "trazem"
    ],
    "preterite": [
      "trouxe",
      "trouxeste",
      "trouxe",
      "trouxemos",
      "trouxestes",
      "trouxeram"
    ],
    "imperfect": [
      "trazia",
      "trazias",
      "trazia",
      "trazíamos",
      "trazíeis",
      "traziam"
    ],
    "future": [
      "trarei",
      "trarás",
      "trará",
      "traremos",
      "trareis",
      "trarão"
    ],
    "gerund": "trazendo",
    "participle": "trazido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/t/trazer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=40046#Portuguese",
      "sha256": "78c67957d95d711bcd6dcda4076060b3222b1de25033624137843a289beb11aa"
    },
    "compoundPast": [
      "tenho trazido",
      "tens trazido",
      "tem trazido",
      "temos trazido",
      "tendes trazido",
      "têm trazido"
    ],
    "informalFuture": [
      "vou trazer",
      "vais trazer",
      "vai trazer",
      "vamos trazer",
      "ides trazer",
      "vão trazer"
    ]
  },
  "ouvir": {
    "english": "hear",
    "present": [
      "ouço",
      "ouves",
      "ouve",
      "ouvimos",
      "ouvis",
      "ouvem"
    ],
    "preterite": [
      "ouvi",
      "ouviste",
      "ouviu",
      "ouvimos",
      "ouvistes",
      "ouviram"
    ],
    "imperfect": [
      "ouvia",
      "ouvias",
      "ouvia",
      "ouvíamos",
      "ouvíeis",
      "ouviam"
    ],
    "future": [
      "ouvirei",
      "ouvirás",
      "ouvirá",
      "ouviremos",
      "ouvireis",
      "ouvirão"
    ],
    "gerund": "ouvindo",
    "participle": "ouvido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/o/ouvir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39841#Portuguese",
      "sha256": "79d0097a422468e34db089d0332b6b88f8d1825d8294d893ac1b9af6e163edec"
    },
    "compoundPast": [
      "tenho ouvido",
      "tens ouvido",
      "tem ouvido",
      "temos ouvido",
      "tendes ouvido",
      "têm ouvido"
    ],
    "informalFuture": [
      "vou ouvir",
      "vais ouvir",
      "vai ouvir",
      "vamos ouvir",
      "ides ouvir",
      "vão ouvir"
    ]
  },
  "pedir": {
    "english": "ask",
    "present": [
      "peço",
      "pedes",
      "pede",
      "pedimos",
      "pedis",
      "pedem"
    ],
    "preterite": [
      "pedi",
      "pediste",
      "pediu",
      "pedimos",
      "pedistes",
      "pediram"
    ],
    "imperfect": [
      "pedia",
      "pedias",
      "pedia",
      "pedíamos",
      "pedíeis",
      "pediam"
    ],
    "future": [
      "pedirei",
      "pedirás",
      "pedirá",
      "pediremos",
      "pedireis",
      "pedirão"
    ],
    "gerund": "pedindo",
    "participle": "pedido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/pedir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=40042#Portuguese",
      "sha256": "858a915c7412bd9da620b35802f8171808c25e85dec7c6a1a85ddaf50b09143a"
    },
    "compoundPast": [
      "tenho pedido",
      "tens pedido",
      "tem pedido",
      "temos pedido",
      "tendes pedido",
      "têm pedido"
    ],
    "informalFuture": [
      "vou pedir",
      "vais pedir",
      "vai pedir",
      "vamos pedir",
      "ides pedir",
      "vão pedir"
    ]
  },
  "sentir": {
    "english": "feel",
    "present": [
      "sinto",
      "sentes",
      "sente",
      "sentimos",
      "sentis",
      "sentem"
    ],
    "preterite": [
      "senti",
      "sentiste",
      "sentiu",
      "sentimos",
      "sentistes",
      "sentiram"
    ],
    "imperfect": [
      "sentia",
      "sentias",
      "sentia",
      "sentíamos",
      "sentíeis",
      "sentiam"
    ],
    "future": [
      "sentirei",
      "sentirás",
      "sentirá",
      "sentiremos",
      "sentireis",
      "sentirão"
    ],
    "gerund": "sentindo",
    "participle": "sentido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/sentir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=52734#Portuguese",
      "sha256": "7dec2bd5b602c5ba051d7484ba09adee4ecd7d94372054b5260a0baba286edbe"
    },
    "compoundPast": [
      "tenho sentido",
      "tens sentido",
      "tem sentido",
      "temos sentido",
      "tendes sentido",
      "têm sentido"
    ],
    "informalFuture": [
      "vou sentir",
      "vais sentir",
      "vai sentir",
      "vamos sentir",
      "ides sentir",
      "vão sentir"
    ]
  },
  "dormir": {
    "english": "sleep",
    "present": [
      "durmo",
      "dormes",
      "dorme",
      "dormimos",
      "dormis",
      "dormem"
    ],
    "preterite": [
      "dormi",
      "dormiste",
      "dormiu",
      "dormimos",
      "dormistes",
      "dormiram"
    ],
    "imperfect": [
      "dormia",
      "dormias",
      "dormia",
      "dormíamos",
      "dormíeis",
      "dormiam"
    ],
    "future": [
      "dormirei",
      "dormirás",
      "dormirá",
      "dormiremos",
      "dormireis",
      "dormirão"
    ],
    "gerund": "dormindo",
    "participle": "dormido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/d/dormir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39737#Portuguese",
      "sha256": "065d2804c29ff0237fafc61e5f438744a73393a4095c64cbabb724eec15e1f35"
    },
    "compoundPast": [
      "tenho dormido",
      "tens dormido",
      "tem dormido",
      "temos dormido",
      "tendes dormido",
      "têm dormido"
    ],
    "informalFuture": [
      "vou dormir",
      "vais dormir",
      "vai dormir",
      "vamos dormir",
      "ides dormir",
      "vão dormir"
    ]
  },
  "seguir": {
    "english": "follow",
    "present": [
      "sigo",
      "segues",
      "segue",
      "seguimos",
      "seguis",
      "seguem"
    ],
    "preterite": [
      "segui",
      "seguiste",
      "seguiu",
      "seguimos",
      "seguistes",
      "seguiram"
    ],
    "imperfect": [
      "seguia",
      "seguias",
      "seguia",
      "seguíamos",
      "seguíeis",
      "seguiam"
    ],
    "future": [
      "seguirei",
      "seguirás",
      "seguirá",
      "seguiremos",
      "seguireis",
      "seguirão"
    ],
    "gerund": "seguindo",
    "participle": "seguido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/seguir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=215386#Portuguese",
      "sha256": "449b0197bc6c8c46d3dad84def72bd79506ae7acd3a166574ed97cce70298f66"
    },
    "compoundPast": [
      "tenho seguido",
      "tens seguido",
      "tem seguido",
      "temos seguido",
      "tendes seguido",
      "têm seguido"
    ],
    "informalFuture": [
      "vou seguir",
      "vais seguir",
      "vai seguir",
      "vamos seguir",
      "ides seguir",
      "vão seguir"
    ]
  },
  "conseguir": {
    "english": "manage",
    "present": [
      "consigo",
      "consegues",
      "consegue",
      "conseguimos",
      "conseguis",
      "conseguem"
    ],
    "preterite": [
      "consegui",
      "conseguiste",
      "conseguiu",
      "conseguimos",
      "conseguistes",
      "conseguiram"
    ],
    "imperfect": [
      "conseguia",
      "conseguias",
      "conseguia",
      "conseguíamos",
      "conseguíeis",
      "conseguiam"
    ],
    "future": [
      "conseguirei",
      "conseguirás",
      "conseguirá",
      "conseguiremos",
      "conseguireis",
      "conseguirão"
    ],
    "gerund": "conseguindo",
    "participle": "conseguido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/conseguir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=215715#Portuguese",
      "sha256": "ef62aff2aa625224730f87f851cd9bc3e644ec8cd7bb76b9d1b3a9c2a8c957ae"
    },
    "compoundPast": [
      "tenho conseguido",
      "tens conseguido",
      "tem conseguido",
      "temos conseguido",
      "tendes conseguido",
      "têm conseguido"
    ],
    "informalFuture": [
      "vou conseguir",
      "vais conseguir",
      "vai conseguir",
      "vamos conseguir",
      "ides conseguir",
      "vão conseguir"
    ]
  },
  "preferir": {
    "english": "prefer",
    "present": [
      "prefiro",
      "preferes",
      "prefere",
      "preferimos",
      "preferis",
      "preferem"
    ],
    "preterite": [
      "preferi",
      "preferiste",
      "preferiu",
      "preferimos",
      "preferistes",
      "preferiram"
    ],
    "imperfect": [
      "preferia",
      "preferias",
      "preferia",
      "preferíamos",
      "preferíeis",
      "preferiam"
    ],
    "future": [
      "preferirei",
      "preferirás",
      "preferirá",
      "preferiremos",
      "preferireis",
      "preferirão"
    ],
    "gerund": "preferindo",
    "participle": "preferido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/preferir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=501721#Portuguese",
      "sha256": "456ef32555453443bdcbdff1fb23b91547ace9e505ce6b354e988226e4fe3811"
    },
    "compoundPast": [
      "tenho preferido",
      "tens preferido",
      "tem preferido",
      "temos preferido",
      "tendes preferido",
      "têm preferido"
    ],
    "informalFuture": [
      "vou preferir",
      "vais preferir",
      "vai preferir",
      "vamos preferir",
      "ides preferir",
      "vão preferir"
    ]
  },
  "servir": {
    "english": "serve",
    "present": [
      "sirvo",
      "serves",
      "serve",
      "servimos",
      "servis",
      "servem"
    ],
    "preterite": [
      "servi",
      "serviste",
      "serviu",
      "servimos",
      "servistes",
      "serviram"
    ],
    "imperfect": [
      "servia",
      "servias",
      "servia",
      "servíamos",
      "servíeis",
      "serviam"
    ],
    "future": [
      "servirei",
      "servirás",
      "servirá",
      "serviremos",
      "servireis",
      "servirão"
    ],
    "gerund": "servindo",
    "participle": "servido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/servir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=102231#Portuguese",
      "sha256": "b2731fc421fd3134ba018a63bb6ae71a1d9621fd432e053836aba0bc4edb8327"
    },
    "compoundPast": [
      "tenho servido",
      "tens servido",
      "tem servido",
      "temos servido",
      "tendes servido",
      "têm servido"
    ],
    "informalFuture": [
      "vou servir",
      "vais servir",
      "vai servir",
      "vamos servir",
      "ides servir",
      "vão servir"
    ]
  },
  "perder": {
    "english": "lose",
    "present": [
      "perco",
      "perdes",
      "perde",
      "perdemos",
      "perdeis",
      "perdem"
    ],
    "preterite": [
      "perdi",
      "perdeste",
      "perdeu",
      "perdemos",
      "perdestes",
      "perderam"
    ],
    "imperfect": [
      "perdia",
      "perdias",
      "perdia",
      "perdíamos",
      "perdíeis",
      "perdiam"
    ],
    "future": [
      "perderei",
      "perderás",
      "perderá",
      "perderemos",
      "perdereis",
      "perderão"
    ],
    "gerund": "perdendo",
    "participle": "perdido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/perder.json",
      "wiktionary": "https://en.wiktionary.org/?curid=58168#Portuguese",
      "sha256": "b48c6c45a54c1581d6dc4c25b96ccde372953181ff86a9960dd9caaa4683c18f"
    },
    "compoundPast": [
      "tenho perdido",
      "tens perdido",
      "tem perdido",
      "temos perdido",
      "tendes perdido",
      "têm perdido"
    ],
    "informalFuture": [
      "vou perder",
      "vais perder",
      "vai perder",
      "vamos perder",
      "ides perder",
      "vão perder"
    ]
  },
  "valer": {
    "english": "be worth",
    "present": [
      "valho",
      "vales",
      "vale",
      "valemos",
      "valeis",
      "valem"
    ],
    "preterite": [
      "vali",
      "valeste",
      "valeu",
      "valemos",
      "valestes",
      "valeram"
    ],
    "imperfect": [
      "valia",
      "valias",
      "valia",
      "valíamos",
      "valíeis",
      "valiam"
    ],
    "future": [
      "valerei",
      "valerás",
      "valerá",
      "valeremos",
      "valereis",
      "valerão"
    ],
    "gerund": "valendo",
    "participle": "valido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/v/valer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=235884#Portuguese",
      "sha256": "c9f2f2030db41b6c9796dc700c620606b606cb81ac6567e9dd899af340b4e23d"
    },
    "compoundPast": [
      "tenho valido",
      "tens valido",
      "tem valido",
      "temos valido",
      "tendes valido",
      "têm valido"
    ],
    "informalFuture": [
      "vou valer",
      "vais valer",
      "vai valer",
      "vamos valer",
      "ides valer",
      "vão valer"
    ]
  },
  "caber": {
    "english": "fit",
    "present": [
      "caibo",
      "cabes",
      "cabe",
      "cabemos",
      "cabeis",
      "cabem"
    ],
    "preterite": [
      "coube",
      "coubeste",
      "coube",
      "coubemos",
      "coubestes",
      "couberam"
    ],
    "imperfect": [
      "cabia",
      "cabias",
      "cabia",
      "cabíamos",
      "cabíeis",
      "cabiam"
    ],
    "future": [
      "caberei",
      "caberás",
      "caberá",
      "caberemos",
      "cabereis",
      "caberão"
    ],
    "gerund": "cabendo",
    "participle": "cabido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/caber.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39750#Portuguese",
      "sha256": "ae2b0a1ff53feeba0159cbea632ae8c23729101edc362d30cac6a01a55df60af"
    },
    "compoundPast": [
      "tenho cabido",
      "tens cabido",
      "tem cabido",
      "temos cabido",
      "tendes cabido",
      "têm cabido"
    ],
    "informalFuture": [
      "vou caber",
      "vais caber",
      "vai caber",
      "vamos caber",
      "ides caber",
      "vão caber"
    ]
  },
  "crer": {
    "english": "believe",
    "present": [
      "creio",
      "crês",
      "crê",
      "cremos",
      "credes",
      "creem"
    ],
    "preterite": [
      "cri",
      "creste",
      "creu",
      "cremos",
      "crestes",
      "creram"
    ],
    "imperfect": [
      "cria",
      "crias",
      "cria",
      "críamos",
      "críeis",
      "criam"
    ],
    "future": [
      "crerei",
      "crerás",
      "crerá",
      "creremos",
      "crereis",
      "crerão"
    ],
    "gerund": "crendo",
    "participle": "crido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/crer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=814251#Portuguese",
      "sha256": "409524cd17604094b5fbfc858fe58361194cbc9edeeffdab37a52fedcba0450e"
    },
    "compoundPast": [
      "tenho crido",
      "tens crido",
      "tem crido",
      "temos crido",
      "tendes crido",
      "têm crido"
    ],
    "informalFuture": [
      "vou crer",
      "vais crer",
      "vai crer",
      "vamos crer",
      "ides crer",
      "vão crer"
    ]
  },
  "ler": {
    "english": "read",
    "present": [
      "leio",
      "lês",
      "lê",
      "lemos",
      "ledes",
      "leem"
    ],
    "preterite": [
      "li",
      "leste",
      "leu",
      "lemos",
      "lestes",
      "leram"
    ],
    "imperfect": [
      "lia",
      "lias",
      "lia",
      "líamos",
      "líeis",
      "liam"
    ],
    "future": [
      "lerei",
      "lerás",
      "lerá",
      "leremos",
      "lereis",
      "lerão"
    ],
    "gerund": "lendo",
    "participle": "lido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/l/ler.json",
      "wiktionary": "https://en.wiktionary.org/?curid=39840#Portuguese",
      "sha256": "70f63cd89acf27bc3a7725101b2e11311c5014a471ca9c93016c3a9ccaf0c323"
    },
    "compoundPast": [
      "tenho lido",
      "tens lido",
      "tem lido",
      "temos lido",
      "tendes lido",
      "têm lido"
    ],
    "informalFuture": [
      "vou ler",
      "vais ler",
      "vai ler",
      "vamos ler",
      "ides ler",
      "vão ler"
    ]
  },
  "rir": {
    "english": "laugh",
    "present": [
      "rio",
      "ris",
      "ri",
      "rimos",
      "rides",
      "riem"
    ],
    "preterite": [
      "ri",
      "riste",
      "riu",
      "rimos",
      "ristes",
      "riram"
    ],
    "imperfect": [
      "ria",
      "rias",
      "ria",
      "ríamos",
      "ríeis",
      "riam"
    ],
    "future": [
      "rirei",
      "rirás",
      "rirá",
      "riremos",
      "rireis",
      "rirão"
    ],
    "gerund": "rindo",
    "participle": "rido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/r/rir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=75344#Portuguese",
      "sha256": "387ac3b58cb30b4e93e5533f7957b0b47a32343ca6c18af48b0b3adb6e7d5f47"
    },
    "compoundPast": [
      "tenho rido",
      "tens rido",
      "tem rido",
      "temos rido",
      "tendes rido",
      "têm rido"
    ],
    "informalFuture": [
      "vou rir",
      "vais rir",
      "vai rir",
      "vamos rir",
      "ides rir",
      "vão rir"
    ]
  },
  "sair": {
    "english": "leave",
    "present": [
      "saio",
      "sais",
      "sai",
      "saímos",
      "saís",
      "saem"
    ],
    "preterite": [
      "saí",
      "saíste",
      "saiu",
      "saímos",
      "saístes",
      "saíram"
    ],
    "imperfect": [
      "saía",
      "saías",
      "saía",
      "saíamos",
      "saíeis",
      "saíam"
    ],
    "future": [
      "sairei",
      "sairás",
      "sairá",
      "sairemos",
      "saireis",
      "sairão"
    ],
    "gerund": "saindo",
    "participle": "saído",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/sair.json",
      "wiktionary": "https://en.wiktionary.org/?curid=106100#Portuguese",
      "sha256": "88b4781b0d216bf8767dca5ade09de8d862f9dba2b2e41a13d724b744ee380cf"
    },
    "compoundPast": [
      "tenho saído",
      "tens saído",
      "tem saído",
      "temos saído",
      "tendes saído",
      "têm saído"
    ],
    "informalFuture": [
      "vou sair",
      "vais sair",
      "vai sair",
      "vamos sair",
      "ides sair",
      "vão sair"
    ]
  },
  "cair": {
    "english": "fall",
    "present": [
      "caio",
      "cais",
      "cai",
      "caímos",
      "caís",
      "caem"
    ],
    "preterite": [
      "caí",
      "caíste",
      "caiu",
      "caímos",
      "caístes",
      "caíram"
    ],
    "imperfect": [
      "caía",
      "caías",
      "caía",
      "caíamos",
      "caíeis",
      "caíam"
    ],
    "future": [
      "cairei",
      "cairás",
      "cairá",
      "cairemos",
      "caireis",
      "cairão"
    ],
    "gerund": "caindo",
    "participle": "caído",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/cair.json",
      "wiktionary": "https://en.wiktionary.org/?curid=277081#Portuguese",
      "sha256": "08ca170cc9d2ad7a5b0a863204a8a570f837155afbef62b002c10e963e7d882d"
    },
    "compoundPast": [
      "tenho caído",
      "tens caído",
      "tem caído",
      "temos caído",
      "tendes caído",
      "têm caído"
    ],
    "informalFuture": [
      "vou cair",
      "vais cair",
      "vai cair",
      "vamos cair",
      "ides cair",
      "vão cair"
    ]
  },
  "subir": {
    "english": "climb",
    "present": [
      "subo",
      "sobes",
      "sobe",
      "subimos",
      "subis",
      "sobem"
    ],
    "preterite": [
      "subi",
      "subiste",
      "subiu",
      "subimos",
      "subistes",
      "subiram"
    ],
    "imperfect": [
      "subia",
      "subias",
      "subia",
      "subíamos",
      "subíeis",
      "subiam"
    ],
    "future": [
      "subirei",
      "subirás",
      "subirá",
      "subiremos",
      "subireis",
      "subirão"
    ],
    "gerund": "subindo",
    "participle": "subido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/subir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=224508#Portuguese",
      "sha256": "46584dd7f0d5eed8af9e214ee2594a57b4bd6b6c6f2143fe47841dc3364218dc"
    },
    "compoundPast": [
      "tenho subido",
      "tens subido",
      "tem subido",
      "temos subido",
      "tendes subido",
      "têm subido"
    ],
    "informalFuture": [
      "vou subir",
      "vais subir",
      "vai subir",
      "vamos subir",
      "ides subir",
      "vão subir"
    ]
  },
  "fugir": {
    "english": "flee",
    "present": [
      "fujo",
      "foges",
      "foge",
      "fugimos",
      "fugis",
      "fogem"
    ],
    "preterite": [
      "fugi",
      "fugiste",
      "fugiu",
      "fugimos",
      "fugistes",
      "fugiram"
    ],
    "imperfect": [
      "fugia",
      "fugias",
      "fugia",
      "fugíamos",
      "fugíeis",
      "fugiam"
    ],
    "future": [
      "fugirei",
      "fugirás",
      "fugirá",
      "fugiremos",
      "fugireis",
      "fugirão"
    ],
    "gerund": "fugindo",
    "participle": "fugido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/f/fugir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=869518#Portuguese",
      "sha256": "2125c0b6e5301774393fb41b88b4faf8c6b893ff58f68301e6c1f70941900001"
    },
    "compoundPast": [
      "tenho fugido",
      "tens fugido",
      "tem fugido",
      "temos fugido",
      "tendes fugido",
      "têm fugido"
    ],
    "informalFuture": [
      "vou fugir",
      "vais fugir",
      "vai fugir",
      "vamos fugir",
      "ides fugir",
      "vão fugir"
    ]
  },
  "mentir": {
    "english": "lie",
    "present": [
      "minto",
      "mentes",
      "mente",
      "mentimos",
      "mentis",
      "mentem"
    ],
    "preterite": [
      "menti",
      "mentiste",
      "mentiu",
      "mentimos",
      "mentistes",
      "mentiram"
    ],
    "imperfect": [
      "mentia",
      "mentias",
      "mentia",
      "mentíamos",
      "mentíeis",
      "mentiam"
    ],
    "future": [
      "mentirei",
      "mentirás",
      "mentirá",
      "mentiremos",
      "mentireis",
      "mentirão"
    ],
    "gerund": "mentindo",
    "participle": "mentido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/m/mentir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=51663#Portuguese",
      "sha256": "26b4fd6295b46c044c4deb174254a95bf83a60e298f161416a786496f71730a8"
    },
    "compoundPast": [
      "tenho mentido",
      "tens mentido",
      "tem mentido",
      "temos mentido",
      "tendes mentido",
      "têm mentido"
    ],
    "informalFuture": [
      "vou mentir",
      "vais mentir",
      "vai mentir",
      "vamos mentir",
      "ides mentir",
      "vão mentir"
    ]
  },
  "vestir": {
    "english": "wear",
    "present": [
      "visto",
      "vestes",
      "veste",
      "vestimos",
      "vestis",
      "vestem"
    ],
    "preterite": [
      "vesti",
      "vestiste",
      "vestiu",
      "vestimos",
      "vestistes",
      "vestiram"
    ],
    "imperfect": [
      "vestia",
      "vestias",
      "vestia",
      "vestíamos",
      "vestíeis",
      "vestiam"
    ],
    "future": [
      "vestirei",
      "vestirás",
      "vestirá",
      "vestiremos",
      "vestireis",
      "vestirão"
    ],
    "gerund": "vestindo",
    "participle": "vestido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/v/vestir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=290934#Portuguese",
      "sha256": "f8232fd83c0d2fb6483855569b8194520f00ea00a9a5c53977ab82057213c266"
    },
    "compoundPast": [
      "tenho vestido",
      "tens vestido",
      "tem vestido",
      "temos vestido",
      "tendes vestido",
      "têm vestido"
    ],
    "informalFuture": [
      "vou vestir",
      "vais vestir",
      "vai vestir",
      "vamos vestir",
      "ides vestir",
      "vão vestir"
    ]
  },
  "medir": {
    "english": "measure",
    "present": [
      "meço",
      "medes",
      "mede",
      "medimos",
      "medis",
      "medem"
    ],
    "preterite": [
      "medi",
      "mediste",
      "mediu",
      "medimos",
      "medistes",
      "mediram"
    ],
    "imperfect": [
      "media",
      "medias",
      "media",
      "medíamos",
      "medíeis",
      "mediam"
    ],
    "future": [
      "medirei",
      "medirás",
      "medirá",
      "mediremos",
      "medireis",
      "medirão"
    ],
    "gerund": "medindo",
    "participle": "medido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/m/medir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=639737#Portuguese",
      "sha256": "5c09054e634d501f39a393e4e49f81349e19f39742c9bed727822b7105a041ed"
    },
    "compoundPast": [
      "tenho medido",
      "tens medido",
      "tem medido",
      "temos medido",
      "tendes medido",
      "têm medido"
    ],
    "informalFuture": [
      "vou medir",
      "vais medir",
      "vai medir",
      "vamos medir",
      "ides medir",
      "vão medir"
    ]
  },
  "repetir": {
    "english": "repeat",
    "present": [
      "repito",
      "repetes",
      "repete",
      "repetimos",
      "repetis",
      "repetem"
    ],
    "preterite": [
      "repeti",
      "repetiste",
      "repetiu",
      "repetimos",
      "repetistes",
      "repetiram"
    ],
    "imperfect": [
      "repetia",
      "repetias",
      "repetia",
      "repetíamos",
      "repetíeis",
      "repetiam"
    ],
    "future": [
      "repetirei",
      "repetirás",
      "repetirá",
      "repetiremos",
      "repetireis",
      "repetirão"
    ],
    "gerund": "repetindo",
    "participle": "repetido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/r/repetir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=641343#Portuguese",
      "sha256": "9775bc7d8ba12aa1552f0d5c870c46b95bbe99478df645841bec0f5124b74029"
    },
    "compoundPast": [
      "tenho repetido",
      "tens repetido",
      "tem repetido",
      "temos repetido",
      "tendes repetido",
      "têm repetido"
    ],
    "informalFuture": [
      "vou repetir",
      "vais repetir",
      "vai repetir",
      "vamos repetir",
      "ides repetir",
      "vão repetir"
    ]
  },
  "cobrir": {
    "english": "cover",
    "present": [
      "cubro",
      "cobres",
      "cobre",
      "cobrimos",
      "cobris",
      "cobrem"
    ],
    "preterite": [
      "cobri",
      "cobriste",
      "cobriu",
      "cobrimos",
      "cobristes",
      "cobriram"
    ],
    "imperfect": [
      "cobria",
      "cobrias",
      "cobria",
      "cobríamos",
      "cobríeis",
      "cobriam"
    ],
    "future": [
      "cobrirei",
      "cobrirás",
      "cobrirá",
      "cobriremos",
      "cobrireis",
      "cobrirão"
    ],
    "gerund": "cobrindo",
    "participle": "coberto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/cobrir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=869126#Portuguese",
      "sha256": "4440829c26924e4d3dd4823376f46fc1c7e16edeed210aef4df44ba2450f8b98"
    },
    "compoundPast": [
      "tenho coberto",
      "tens coberto",
      "tem coberto",
      "temos coberto",
      "tendes coberto",
      "têm coberto"
    ],
    "informalFuture": [
      "vou cobrir",
      "vais cobrir",
      "vai cobrir",
      "vamos cobrir",
      "ides cobrir",
      "vão cobrir"
    ]
  },
  "descobrir": {
    "english": "discover",
    "present": [
      "descubro",
      "descobres",
      "descobre",
      "descobrimos",
      "descobris",
      "descobrem"
    ],
    "preterite": [
      "descobri",
      "descobriste",
      "descobriu",
      "descobrimos",
      "descobristes",
      "descobriram"
    ],
    "imperfect": [
      "descobria",
      "descobrias",
      "descobria",
      "descobríamos",
      "descobríeis",
      "descobriam"
    ],
    "future": [
      "descobrirei",
      "descobrirás",
      "descobrirá",
      "descobriremos",
      "descobrireis",
      "descobrirão"
    ],
    "gerund": "descobrindo",
    "participle": "descoberto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/d/descobrir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=99090#Portuguese",
      "sha256": "460555d65cd011571963bc96157fcaa5c3b982cc754986e24dc577419fe9c0cb"
    },
    "compoundPast": [
      "tenho descoberto",
      "tens descoberto",
      "tem descoberto",
      "temos descoberto",
      "tendes descoberto",
      "têm descoberto"
    ],
    "informalFuture": [
      "vou descobrir",
      "vais descobrir",
      "vai descobrir",
      "vamos descobrir",
      "ides descobrir",
      "vão descobrir"
    ]
  },
  "abrir": {
    "english": "open",
    "present": [
      "abro",
      "abres",
      "abre",
      "abrimos",
      "abris",
      "abrem"
    ],
    "preterite": [
      "abri",
      "abriste",
      "abriu",
      "abrimos",
      "abristes",
      "abriram"
    ],
    "imperfect": [
      "abria",
      "abrias",
      "abria",
      "abríamos",
      "abríeis",
      "abriam"
    ],
    "future": [
      "abrirei",
      "abrirás",
      "abrirá",
      "abriremos",
      "abrireis",
      "abrirão"
    ],
    "gerund": "abrindo",
    "participle": "aberto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/a/abrir.json",
      "wiktionary": "https://en.wiktionary.org/?curid=97766#Portuguese",
      "sha256": "bef55c41c35f7d1c81fc15206550e9ae55b6bed34bf645f8590bd9cce534aaf6"
    },
    "compoundPast": [
      "tenho aberto",
      "tens aberto",
      "tem aberto",
      "temos aberto",
      "tendes aberto",
      "têm aberto"
    ],
    "informalFuture": [
      "vou abrir",
      "vais abrir",
      "vai abrir",
      "vamos abrir",
      "ides abrir",
      "vão abrir"
    ]
  },
  "escrever": {
    "english": "write",
    "present": [
      "escrevo",
      "escreves",
      "escreve",
      "escrevemos",
      "escreveis",
      "escrevem"
    ],
    "preterite": [
      "escrevi",
      "escreveste",
      "escreveu",
      "escrevemos",
      "escrevestes",
      "escreveram"
    ],
    "imperfect": [
      "escrevia",
      "escrevias",
      "escrevia",
      "escrevíamos",
      "escrevíeis",
      "escreviam"
    ],
    "future": [
      "escreverei",
      "escreverás",
      "escreverá",
      "escreveremos",
      "escrevereis",
      "escreverão"
    ],
    "gerund": "escrevendo",
    "participle": "escrito",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/e/escrever.json",
      "wiktionary": "https://en.wiktionary.org/?curid=849512#Portuguese",
      "sha256": "bc93413c9bce737474ca4fd122a77a2f2e744961584aa0750b7292723a52ccc2"
    },
    "compoundPast": [
      "tenho escrito",
      "tens escrito",
      "tem escrito",
      "temos escrito",
      "tendes escrito",
      "têm escrito"
    ],
    "informalFuture": [
      "vou escrever",
      "vais escrever",
      "vai escrever",
      "vamos escrever",
      "ides escrever",
      "vão escrever"
    ]
  },
  "morrer": {
    "english": "die",
    "present": [
      "morro",
      "morres",
      "morre",
      "morremos",
      "morreis",
      "morrem"
    ],
    "preterite": [
      "morri",
      "morreste",
      "morreu",
      "morremos",
      "morrestes",
      "morreram"
    ],
    "imperfect": [
      "morria",
      "morrias",
      "morria",
      "morríamos",
      "morríeis",
      "morriam"
    ],
    "future": [
      "morrerei",
      "morrerás",
      "morrerá",
      "morreremos",
      "morrereis",
      "morrerão"
    ],
    "gerund": "morrendo",
    "participle": "morrido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/m/morrer.json",
      "wiktionary": "https://en.wiktionary.org/?curid=239248#Portuguese",
      "sha256": "5f66fb088e06870461cd3f28c4bb3fb7ee317c1f2d2293f743ead786a1845a63"
    },
    "compoundPast": [
      "tenho morrido",
      "tens morrido",
      "tem morrido",
      "temos morrido",
      "tendes morrido",
      "têm morrido"
    ],
    "informalFuture": [
      "vou morrer",
      "vais morrer",
      "vai morrer",
      "vamos morrer",
      "ides morrer",
      "vão morrer"
    ],
    "participleVariants": [
      "morrido",
      "morto"
    ],
    "participleNote": "Use morrido with ter/haver; morto is also used adjectivally."
  },
  "manter": {
    "english": "maintain",
    "present": [
      "mantenho",
      "manténs",
      "mantém",
      "mantemos",
      "mantendes",
      "mantêm"
    ],
    "preterite": [
      "mantive",
      "mantiveste",
      "manteve",
      "mantivemos",
      "mantivestes",
      "mantiveram"
    ],
    "imperfect": [
      "mantinha",
      "mantinhas",
      "mantinha",
      "mantínhamos",
      "mantínheis",
      "mantinham"
    ],
    "future": [
      "manterei",
      "manterás",
      "manterá",
      "manteremos",
      "mantereis",
      "manterão"
    ],
    "gerund": "mantendo",
    "participle": "mantido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/m/manter.json",
      "wiktionary": "https://en.wiktionary.org/?curid=1184488#Portuguese",
      "sha256": "4f9053c67864915a923cdf20ac2b18075904c3948524c41734a234adbdddb7ea"
    },
    "compoundPast": [
      "tenho mantido",
      "tens mantido",
      "tem mantido",
      "temos mantido",
      "tendes mantido",
      "têm mantido"
    ],
    "informalFuture": [
      "vou manter",
      "vais manter",
      "vai manter",
      "vamos manter",
      "ides manter",
      "vão manter"
    ]
  },
  "conter": {
    "english": "contain",
    "present": [
      "contenho",
      "conténs",
      "contém",
      "contemos",
      "contendes",
      "contêm"
    ],
    "preterite": [
      "contive",
      "contiveste",
      "conteve",
      "contivemos",
      "contivestes",
      "contiveram"
    ],
    "imperfect": [
      "continha",
      "continhas",
      "continha",
      "contínhamos",
      "contínheis",
      "continham"
    ],
    "future": [
      "conterei",
      "conterás",
      "conterá",
      "conteremos",
      "contereis",
      "conterão"
    ],
    "gerund": "contendo",
    "participle": "contido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/conter.json",
      "wiktionary": "https://en.wiktionary.org/?curid=499100#Portuguese",
      "sha256": "d373383485e48e0ca956932b9526b45219523f25e3d6db3f5429415a707b503c"
    },
    "compoundPast": [
      "tenho contido",
      "tens contido",
      "tem contido",
      "temos contido",
      "tendes contido",
      "têm contido"
    ],
    "informalFuture": [
      "vou conter",
      "vais conter",
      "vai conter",
      "vamos conter",
      "ides conter",
      "vão conter"
    ]
  },
  "obter": {
    "english": "obtain",
    "present": [
      "obtenho",
      "obténs",
      "obtém",
      "obtemos",
      "obtendes",
      "obtêm"
    ],
    "preterite": [
      "obtive",
      "obtiveste",
      "obteve",
      "obtivemos",
      "obtivestes",
      "obtiveram"
    ],
    "imperfect": [
      "obtinha",
      "obtinhas",
      "obtinha",
      "obtínhamos",
      "obtínheis",
      "obtinham"
    ],
    "future": [
      "obterei",
      "obterás",
      "obterá",
      "obteremos",
      "obtereis",
      "obterão"
    ],
    "gerund": "obtendo",
    "participle": "obtido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/o/obter.json",
      "wiktionary": "https://en.wiktionary.org/?curid=2028038#Portuguese",
      "sha256": "ee658742df2a3676786e534fb2d33d0752702d45ae54c8d5e37fa784a751da94"
    },
    "compoundPast": [
      "tenho obtido",
      "tens obtido",
      "tem obtido",
      "temos obtido",
      "tendes obtido",
      "têm obtido"
    ],
    "informalFuture": [
      "vou obter",
      "vais obter",
      "vai obter",
      "vamos obter",
      "ides obter",
      "vão obter"
    ]
  },
  "deter": {
    "english": "detain",
    "present": [
      "detenho",
      "deténs",
      "detém",
      "detemos",
      "detendes",
      "detêm"
    ],
    "preterite": [
      "detive",
      "detiveste",
      "deteve",
      "detivemos",
      "detivestes",
      "detiveram"
    ],
    "imperfect": [
      "detinha",
      "detinhas",
      "detinha",
      "detínhamos",
      "detínheis",
      "detinham"
    ],
    "future": [
      "deterei",
      "deterás",
      "deterá",
      "deteremos",
      "detereis",
      "deterão"
    ],
    "gerund": "detendo",
    "participle": "detido",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/d/deter.json",
      "wiktionary": "https://en.wiktionary.org/?curid=187232#Portuguese",
      "sha256": "34c5ef066db3956a1b921ecc178ccae22c94ec4d69cc0103724418d55c85671b"
    },
    "compoundPast": [
      "tenho detido",
      "tens detido",
      "tem detido",
      "temos detido",
      "tendes detido",
      "têm detido"
    ],
    "informalFuture": [
      "vou deter",
      "vais deter",
      "vai deter",
      "vamos deter",
      "ides deter",
      "vão deter"
    ]
  },
  "propor": {
    "english": "propose",
    "present": [
      "proponho",
      "propões",
      "propõe",
      "propomos",
      "propondes",
      "propõem"
    ],
    "preterite": [
      "propus",
      "propuseste",
      "propôs",
      "propusemos",
      "propusestes",
      "propuseram"
    ],
    "imperfect": [
      "propunha",
      "propunhas",
      "propunha",
      "propúnhamos",
      "propúnheis",
      "propunham"
    ],
    "future": [
      "proporei",
      "proporás",
      "proporá",
      "proporemos",
      "proporeis",
      "proporão"
    ],
    "gerund": "propondo",
    "participle": "proposto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/propor.json",
      "wiktionary": "https://en.wiktionary.org/?curid=1099916#Portuguese",
      "sha256": "8b4406d18a2e6ad2b39379acab87a84acf4eaa037ee79a44ed29c7009cd7d1e1"
    },
    "compoundPast": [
      "tenho proposto",
      "tens proposto",
      "tem proposto",
      "temos proposto",
      "tendes proposto",
      "têm proposto"
    ],
    "informalFuture": [
      "vou propor",
      "vais propor",
      "vai propor",
      "vamos propor",
      "ides propor",
      "vão propor"
    ]
  },
  "supor": {
    "english": "suppose",
    "present": [
      "suponho",
      "supões",
      "supõe",
      "supomos",
      "supondes",
      "supõem"
    ],
    "preterite": [
      "supus",
      "supuseste",
      "supôs",
      "supusemos",
      "supusestes",
      "supuseram"
    ],
    "imperfect": [
      "supunha",
      "supunhas",
      "supunha",
      "supúnhamos",
      "supúnheis",
      "supunham"
    ],
    "future": [
      "suporei",
      "suporás",
      "suporá",
      "suporemos",
      "suporeis",
      "suporão"
    ],
    "gerund": "supondo",
    "participle": "suposto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/s/supor.json",
      "wiktionary": "https://en.wiktionary.org/?curid=525771#Portuguese",
      "sha256": "04e1d6c494da0fd05afbf47e4f24e458d394e0bb6a2fe8189fb0eb1911ca36f0"
    },
    "compoundPast": [
      "tenho suposto",
      "tens suposto",
      "tem suposto",
      "temos suposto",
      "tendes suposto",
      "têm suposto"
    ],
    "informalFuture": [
      "vou supor",
      "vais supor",
      "vai supor",
      "vamos supor",
      "ides supor",
      "vão supor"
    ]
  },
  "compor": {
    "english": "compose",
    "present": [
      "componho",
      "compões",
      "compõe",
      "compomos",
      "compondes",
      "compõem"
    ],
    "preterite": [
      "compus",
      "compuseste",
      "compôs",
      "compusemos",
      "compusestes",
      "compuseram"
    ],
    "imperfect": [
      "compunha",
      "compunhas",
      "compunha",
      "compúnhamos",
      "compúnheis",
      "compunham"
    ],
    "future": [
      "comporei",
      "comporás",
      "comporá",
      "comporemos",
      "comporeis",
      "comporão"
    ],
    "gerund": "compondo",
    "participle": "composto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/c/compor.json",
      "wiktionary": "https://en.wiktionary.org/?curid=1893717#Portuguese",
      "sha256": "e0207865eb4487180a08c03d0e965b659f590c9d953410ae95da14422e1da9e7"
    },
    "compoundPast": [
      "tenho composto",
      "tens composto",
      "tem composto",
      "temos composto",
      "tendes composto",
      "têm composto"
    ],
    "informalFuture": [
      "vou compor",
      "vais compor",
      "vai compor",
      "vamos compor",
      "ides compor",
      "vão compor"
    ]
  },
  "prever": {
    "english": "foresee",
    "present": [
      "prevejo",
      "prevês",
      "prevê",
      "prevemos",
      "prevedes",
      "preveem"
    ],
    "preterite": [
      "previ",
      "previste",
      "previu",
      "previmos",
      "previstes",
      "previram"
    ],
    "imperfect": [
      "previa",
      "previas",
      "previa",
      "prevíamos",
      "prevíeis",
      "previam"
    ],
    "future": [
      "preverei",
      "preverás",
      "preverá",
      "preveremos",
      "prevereis",
      "preverão"
    ],
    "gerund": "prevendo",
    "participle": "previsto",
    "provenance": {
      "source": "https://raw.githubusercontent.com/ian-hamlin/verb-data/219257391a0e72250c472ce1559bbc188c1b8d50/json/portuguese/content/p/prever.json",
      "wiktionary": "https://en.wiktionary.org/?curid=536161#Portuguese",
      "sha256": "2aefa6606590aa12c0adf527cfeaa274f30f1dd17370419501acf0aedc20c12d"
    },
    "compoundPast": [
      "tenho previsto",
      "tens previsto",
      "tem previsto",
      "temos previsto",
      "tendes previsto",
      "têm previsto"
    ],
    "informalFuture": [
      "vou prever",
      "vais prever",
      "vai prever",
      "vamos prever",
      "ides prever",
      "vão prever"
    ]
  }
};
    pack.irregularVerbProvenance = {
  "source": "https://github.com/ian-hamlin/verb-data",
  "commit": "219257391a0e72250c472ce1559bbc188c1b8d50",
  "license": "CC-BY-SA-3.0",
  "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/",
  "attribution": "Wiktionary contributors; JSON extraction by ian-hamlin/verb-data; selected, normalized and adapted for the Vocabulary App.",
  "persons": [
    "eu",
    "tu",
    "ele/ela/você",
    "nós",
    "vós",
    "eles/elas/vocês"
  ],
  "selection": "Curated 50 pedagogically useful irregular verbs, not a corpus-frequency ranking; includes irregular participles.",
  "dialect": "Brazilian Portuguese target; upstream may contain European variants requiring normalization.",
  "derivations": {
    "compoundPast": "present indicative of ter + invariant masculine singular participle; repeated/ongoing past, NOT general English simple past",
    "informalFuture": "present indicative of ir + infinitive"
  },
  "status": "50 complete records; 13 source defects/variants normalized; estar and prever independently cross-checked; remaining tables require independent editorial review.",
  "normalizations": [
    {
      "verb": "estar",
      "tense": "present",
      "personIndex": 3,
      "original": "estamos - estámos",
      "replacement": "estamos"
    },
    {
      "verb": "estar",
      "tense": "imperfect",
      "personIndex": 5,
      "original": "estávam",
      "replacement": "estavam"
    },
    {
      "verb": "estar",
      "tense": "future",
      "personIndex": 1,
      "original": "estareis",
      "replacement": "estarás"
    },
    {
      "verb": "ir",
      "tense": "present",
      "personIndex": 3,
      "original": "vamos - imos",
      "replacement": "vamos"
    },
    {
      "verb": "querer",
      "tense": "present",
      "personIndex": 2,
      "original": "querquere",
      "replacement": "quer"
    },
    {
      "verb": "ver",
      "tense": "present",
      "personIndex": 5,
      "original": "veemObsolete:vêem",
      "replacement": "veem"
    },
    {
      "verb": "haver",
      "tense": "present",
      "personIndex": 3,
      "original": "havemos - hemos",
      "replacement": "havemos"
    },
    {
      "verb": "haver",
      "tense": "present",
      "personIndex": 4,
      "original": "haveisheis",
      "replacement": "haveis"
    },
    {
      "verb": "ouvir",
      "tense": "present",
      "personIndex": 0,
      "original": "ouçooiço",
      "replacement": "ouço"
    },
    {
      "verb": "valer",
      "tense": "present",
      "personIndex": 2,
      "original": "valeval",
      "replacement": "vale"
    },
    {
      "verb": "crer",
      "tense": "present",
      "personIndex": 5,
      "original": "creemObsolete:crêem",
      "replacement": "creem"
    },
    {
      "verb": "ler",
      "tense": "present",
      "personIndex": 5,
      "original": "leemObsolete:lêem",
      "replacement": "leem"
    },
    {
      "verb": "prever",
      "tense": "present",
      "personIndex": 5,
      "original": "preveemObsolete:prevêem",
      "replacement": "preveem"
    }
  ],
  "validationSources": [
    "https://www.conjugacao.com.br/verbo-estar/",
    "https://www.conjugacao.com.br/verbo-prever/"
  ]
};
    var PT_STUDY_HTML = "<h3 class=\"study-method-label\">Conjugation</h3>\n<details class=\"fc-set-acc\"><summary class=\"fc-set-head\">⚙️ Conjugation Settings</summary><div class=\"fc-set-body conj-controls\">\n<label>Mode<select id=\"conjMode\" onchange=\"setConjSetting('conjMode',this.value)\"><option value=\"next\">Next</option><option value=\"speed\">Fast / Slow</option><option value=\"swipe\">Swipe</option></select></label>\n<label>Verb family<select id=\"conjFamily\" onchange=\"setConjSetting('conjFamily',this.value);renderConjLibrary()\"><option value=\"all\">All verbs</option><option value=\"ar\">-ar</option><option value=\"er\">-er</option><option value=\"ir\">-ir</option></select></label>\n<label>Form<select id=\"conjTense\" onchange=\"setConjSetting('conjTense',this.value)\"><option value=\"all\">All forms</option><option value=\"present\">Present</option><option value=\"preterite\">Completed past</option><option value=\"imperfect\">Habitual past</option><option value=\"future\">Formal future</option><option value=\"informalFuture\">Informal future</option><option value=\"compoundPast\">Repeated recent past (ter)</option><option value=\"gerund\">In progress</option><option value=\"participle\">Earlier past</option></select></label>\n<label><input id=\"conjEnding\" type=\"checkbox\" onchange=\"setConjSetting('conjEnding',this.checked)\"> Type just the verb ending</label>\n<label><input id=\"autoSpeechTyping\" type=\"checkbox\" onchange=\"setConjSetting('autoSpeechTyping',this.checked)\"> Voice typing on open</label>\n<label><input id=\"conjDaily\" type=\"checkbox\" onchange=\"setConjSetting('conjDaily',this.checked)\"> Include verb of the day</label>\n<div id=\"conj-daily-label\"></div><details><summary>Starred verbs</summary><div id=\"conj-library\" class=\"conj-library\"></div></details>\n</div></details>\n<div id=\"conj-prompt\" class=\"conj-prompt\" role=\"button\" tabindex=\"0\" aria-label=\"Reveal conjugation answer\" onclick=\"if(!window._conjSwiping)checkConj()\" onkeydown=\"if(event.key==='Enter'||event.key===' '){event.preventDefault();checkConj()}\"></div>\n<div id=\"conj-ending-hint\" class=\"conj-ending-hint\"></div>\n<div class=\"conj-input-row\"><input class=\"write-input\" id=\"conj-input\" type=\"text\" autocomplete=\"off\" autocapitalize=\"off\" spellcheck=\"false\" onkeydown=\"if(event.key==='Enter')checkConj()\"><button type=\"button\" class=\"fcp-btn\" id=\"conj-mic\" aria-label=\"Voice typing\" aria-pressed=\"false\" onclick=\"conjMic()\">🎙</button></div>\n<div class=\"write-result\" id=\"conj-result\" style=\"display:none\" aria-live=\"polite\"></div>\n<div class=\"study-action-row\"><button type=\"button\" class=\"study-check-btn\" id=\"conj-check-btn\" onclick=\"checkConj()\">Next →</button></div>\n<div id=\"conj-scores\" class=\"study-action-row\" hidden><button class=\"fcp-btn\" onclick=\"scoreConj('slow')\">Slow</button><button class=\"fcp-btn\" onclick=\"scoreConj('fast')\">Fast</button></div>\n";
    var PT_PERSONS = [
      {pt:'eu',en:'I',i:0}, {pt:'tu',en:'thou',i:1,context:'Archaic / scripture'},
      {pt:'você',en:'you',i:2}, {pt:'nós',en:'we',i:3},
      {pt:'vós',en:'ye',i:4,context:'Archaic / scripture'}, {pt:'eles',en:'they',i:5},
      {pt:'a gente',en:'we',i:2}, {pt:'Maria',en:'Maria',i:2},
      {pt:'os cachorros',en:'the dogs',i:5}, {pt:'ele',en:'he',i:2}, {pt:'ela',en:'she',i:2}
    ];
    var PT_REGULAR_ENDINGS = {
      ar:{present:['o','as','a','amos','ais','am'],preterite:['ei','aste','ou','amos','astes','aram'],imperfect:['ava','avas','ava','ávamos','áveis','avam'],gerund:'ando',participle:'ado'},
      er:{present:['o','es','e','emos','eis','em'],preterite:['i','este','eu','emos','estes','eram'],imperfect:['ia','ias','ia','íamos','íeis','iam'],gerund:'endo',participle:'ido'},
      ir:{present:['o','es','e','imos','is','em'],preterite:['i','iste','iu','imos','istes','iram'],imperfect:['ia','ias','ia','íamos','íeis','iam'],gerund:'indo',participle:'ido'}
    };
    var EN_IRREGULAR = {be:'was',have:'had',do:'did',go:'went',come:'came',see:'saw',get:'got',make:'made',take:'took',give:'gave',know:'knew',think:'thought',say:'said',tell:'told',find:'found',leave:'left',feel:'felt',put:'put',bring:'brought',buy:'bought',eat:'ate',drink:'drank',sleep:'slept',read:'read',write:'wrote',speak:'spoke',run:'ran',begin:'began',choose:'chose',hear:'heard'};
    var PT_REGULAR_VERBS = {falar:'speak',estudar:'study',pular:'jump',olhar:'look',encontrar:'find',trabalhar:'work',morar:'live',comer:'eat',beber:'drink',aprender:'learn',vender:'sell',dividir:'share',partir:'leave',chover:'rain'};
    var PT_VERIFIED_LIBRARY_VERBS = {jantar:'dine',construir:'build'};
    // Library verbs outside the compiled irregular set need an explicit reviewed paradigm.
    // In particular, construir must never fall through to regular -ir endings (construi).
    var PT_VERIFIED_PARADIGMS = {construir:{present:['construo','constróis','constrói','construímos','construís','constroem'],preterite:['construí','construíste','construiu','construímos','construístes','construíram'],participle:'construído'}};
    // Reviewed micro-sentence complements. kind controls a natural English perfect aspect:
    // activities use "have been …", achievements use "have … several times", states "have … lately".
    var PT_USAGE = {
      ser:{pt:'um bom amigo',en:'a good friend',kind:'state'},estar:{pt:'em casa',en:'at home',kind:'state'},ter:{pt:'tempo',en:'time',kind:'state'},
      ir:{pt:'para casa',en:'home',kind:'telic'},fazer:{pt:'o trabalho',en:'the work',kind:'activity'},poder:{pt:'ajudar',en:'help',kind:'state'},
      querer:{pt:'sair',en:'to go out',kind:'state'},dizer:{pt:'a verdade',en:'the truth',kind:'telic'},saber:{pt:'a resposta',en:'the answer',kind:'state'},
      ver:{pt:'o quadro',en:'the board',kind:'activity'},dar:{pt:'um presente',en:'a gift',kind:'telic'},vir:{pt:'para casa',en:'home',kind:'telic'},
      pôr:{pt:'o livro na mesa',en:'the book on the table',kind:'telic'},trazer:{pt:'o livro',en:'the book',kind:'telic'},ouvir:{pt:'uma música',en:'a song',kind:'activity'},
      pedir:{pt:'ajuda',en:'for help',kind:'telic'},sentir:{pt:'o tecido',en:'the fabric',kind:'activity'},dormir:{pt:'bem',en:'well',kind:'activity'},
      seguir:{pt:'o mapa',en:'the map',kind:'activity'},conseguir:{pt:'terminar',en:'to finish',kind:'telic'},preferir:{pt:'chá',en:'tea',kind:'state'},
      servir:{pt:'o jantar',en:'dinner',kind:'activity'},perder:{pt:'a chave',en:'the key',kind:'telic'},valer:{pt:'o esforço',en:'the effort',kind:'state'},
      caber:{pt:'na mochila',en:'in the backpack',kind:'state'},crer:{pt:'na história',en:'the story',kind:'state'},ler:{pt:'um livro',en:'a book',kind:'activity'},
      rir:{pt:'da piada',en:'at the joke',kind:'activity'},sair:{pt:'cedo',en:'early',kind:'telic'},cair:{pt:'da cadeira',en:'off the chair',kind:'telic'},
      subir:{pt:'a escada',en:'the stairs',kind:'activity'},fugir:{pt:'do perigo',en:'from danger',kind:'telic'},mentir:{pt:'sobre isso',en:'about it',kind:'activity'},
      vestir:{pt:'um casaco',en:'a coat',kind:'activity'},medir:{pt:'a mesa',en:'the table',kind:'activity'},repetir:{pt:'a frase',en:'the sentence',kind:'activity'},
      cobrir:{pt:'o bolo',en:'the cake',kind:'telic'},descobrir:{pt:'a resposta',en:'the answer',kind:'telic'},abrir:{pt:'a janela',en:'the window',kind:'telic'},
      escrever:{pt:'uma carta',en:'a letter',kind:'activity'},morrer:{pt:'de rir',en:'of laughter',kind:'telic'},manter:{pt:'o ritmo',en:'the pace',kind:'activity'},
      conter:{pt:'água',en:'water',kind:'state'},obter:{pt:'um resultado',en:'a result',kind:'telic'},deter:{pt:'o suspeito',en:'the suspect',kind:'telic'},
      propor:{pt:'uma ideia',en:'an idea',kind:'telic'},supor:{pt:'que sim',en:'so',kind:'state'},compor:{pt:'uma música',en:'a song',kind:'activity'},
      prever:{pt:'o resultado',en:'the outcome',kind:'telic'},encontrar:{pt:'a chave',en:'the key',kind:'telic'},construir:{pt:'uma casa',en:'a house',kind:'activity'}
    };
    var _libraryGloss = {};
    function ptInflect(verb,tense,index) {
      index=Number(index); if(index<0||index>5||index%1) return null;
      var irregular=PT_IRREGULAR_VERBS[verb],verified=PT_VERIFIED_PARADIGMS[verb],family=verb.slice(-2),endings=PT_REGULAR_ENDINGS[family];
      if(!irregular&&!verified&&!PT_REGULAR_VERBS[verb]&&!PT_VERIFIED_LIBRARY_VERBS[verb])return null;
      if(tense==='informalFuture')return PT_IRREGULAR_VERBS.ir.present[index]+' '+verb;
      if(tense==='compoundPast')return PT_IRREGULAR_VERBS.ter.present[index]+' '+ptInflect(verb,'participle',index);
      if(irregular&&irregular[tense])return Array.isArray(irregular[tense])?irregular[tense][index]:irregular[tense];
      if(verified&&verified[tense])return Array.isArray(verified[tense])?verified[tense][index]:verified[tense];
      if(tense==='future')return verb+['ei','ás','á','emos','eis','ão'][index];
      var ending=endings&&endings[tense];
      var stem=verb.slice(0,-2);if(tense==='preterite'&&index===0){if(/car$/.test(verb))stem=stem.slice(0,-1)+'qu';else if(/gar$/.test(verb))stem=stem.slice(0,-1)+'gu';else if(/çar$/.test(verb))stem=stem.slice(0,-1)+'c';}
      if(tense==='present'&&index===0){if(/ger$|gir$/.test(verb))stem=stem.slice(0,-1)+'j';else if(/cer$|cir$/.test(verb))stem=stem.slice(0,-1)+'ç';}
      return ending?stem+(Array.isArray(ending)?ending[index]:ending):null;
    }
    function englishPast(verb){
      if(verb==='be worth')return 'was worth';
      var special={lose:'lost',fall:'fell',wear:'wore',lie:'lied',flee:'fled',foresee:'foresaw',can:'could',fit:'fit',maintain:'maintained',prefer:'preferred'};
      if(special[verb]||EN_IRREGULAR[verb])return special[verb]||EN_IRREGULAR[verb];
      if(/e$/.test(verb))return verb+'d';if(/[^aeiou]y$/.test(verb))return verb.slice(0,-1)+'ied';
      if(/^(stop|plan|drop|chat|jog|clap|shop|map|hug)$/.test(verb))return verb+verb.slice(-1)+'ed';
      return verb+'ed';
    }
    function englishParticiple(verb){
      return ({be:'been','be worth':'been worth',can:'been able to',go:'gone',see:'seen',take:'taken',give:'given',write:'written',eat:'eaten',drink:'drunk',speak:'spoken',do:'done',come:'come',get:'gotten',know:'known',choose:'chosen',begin:'begun',run:'run',wear:'worn',foresee:'foreseen',fall:'fallen'})[verb]||englishPast(verb);
    }
    function englishThird(verb){if(verb==='be worth')return 'is worth';return ({be:'is',have:'has',do:'does',go:'goes'})[verb]||(/[^aeiou]y$/.test(verb)?verb.slice(0,-1)+'ies':/(s|sh|ch|x|o)$/.test(verb)?verb+'es':verb+'s');}
    function englishIng(verb){if(verb==='can')return 'being able to';if(verb==='be worth')return 'being worth';return ({be:'being',run:'running',get:'getting',put:'putting',begin:'beginning',lie:'lying',die:'dying',fit:'fitting',prefer:'preferring'})[verb]||(/ie$/.test(verb)?verb.slice(0,-2)+'ying':/[^e]e$/.test(verb)?verb.slice(0,-1)+'ing':verb+'ing');}
    function englishBe(subject,past){if(subject.pt==='tu')return past?'wast':'art';if(past)return subject.i===0||subject.i===2&&subject.pt!=='você'&&subject.pt!=='a gente'?'was':'were';return subject.i===0?'am':subject.i===2&&subject.pt!=='você'&&subject.pt!=='a gente'?'is':'are';}
    function englishArchaicPresent(verb){if(verb==='be'||verb==='be worth')return verb==='be'?'art':'art worth';return ({have:'hast',do:'dost',can:'canst',go:'goest'})[verb]||(/e$/.test(verb)?verb+'st':/[^aeiou]y$/.test(verb)?verb.slice(0,-1)+'iest':verb+'est');}
    function englishArchaicPast(verb){var special={be:'wast','be worth':'wast worth',have:'hadst',do:'didst',can:'couldst'};if(special[verb])return special[verb];var past=englishPast(verb);return /e$/.test(past)?past+'st':past+'est';}
    function impersonalConjQuestion(verb,tense) {
      if(verb==='haver') {
        var frames={present:['há pessoas aqui','there are people here'],preterite:['houve pessoas aqui','there were people here'],imperfect:['havia pessoas aqui','there used to be people here'],future:['haverá pessoas aqui','there will be people here'],informalFuture:['vai haver pessoas aqui','there are going to be people here'],compoundPast:['tem havido mudanças aqui','there have been changes here lately'],gerund:['está havendo mudanças aqui','changes are taking place here'],participle:['tinha havido mudanças aqui','there had been changes here']};
        var answers={present:'há',preterite:'houve',imperfect:'havia',future:'haverá',informalFuture:'vai haver',compoundPast:'tem havido',gerund:'está havendo',participle:'tinha havido'};
        var frame=frames[tense];if(!frame)return null;return {verb:verb,tense:tense,subject:{pt:'',en:'there',i:2,context:'Impersonal / existential'},english:frame[1],target:frame[0],answer:answers[tense],ending:null};
      }
      if(verb==='chover') {
        var form=ptInflect(verb,tense,2);if(!form)return null;
        var en={present:'it is raining',preterite:'it rained',imperfect:'it used to rain',future:'it will rain',informalFuture:'it is going to rain',compoundPast:'it has been raining lately',gerund:'it is raining',participle:'it had rained'}[tense];
        if(tense==='gerund')form='está '+form;if(tense==='participle')form='tinha '+form;
        return {verb:verb,tense:tense,subject:{pt:'',en:'it',i:2,context:'Impersonal / weather'},english:en,target:form,answer:form,ending:null};
      }
      return null;
    }
    function makeConjQuestion(verb,tense,subject) {
      if(verb==='haver'||verb==='chover')return impersonalConjQuestion(verb,tense);
      var form=ptInflect(verb,tense,subject.i);if(!form)return null;
      var gloss=PT_REGULAR_VERBS[verb]||PT_VERIFIED_LIBRARY_VERBS[verb]||_libraryGloss[verb]||(PT_IRREGULAR_VERBS[verb]&&PT_IRREGULAR_VERBS[verb].english);if(!gloss)return null;
      if(gloss==='be able to')gloss='can';
      var usage=PT_USAGE[verb]||{pt:'',en:'',kind:'activity'},third=subject.i===2&&subject.pt!=='você'&&subject.pt!=='a gente',archaic=subject.pt==='tu';
      var en=subject.en,phrase=gloss,aux,timeFrame='';
      if(tense==='present')phrase=gloss==='be'?englishBe(subject,false):gloss==='be worth'&&!archaic?englishBe(subject,false)+' worth':gloss==='can'?(archaic?'canst':'can'):archaic?englishArchaicPresent(gloss):third?englishThird(gloss):gloss;
      if(tense==='preterite')phrase=archaic?englishArchaicPast(gloss):gloss==='can'?'could':gloss==='be'||gloss==='be worth'?englishBe(subject,true)+(gloss==='be worth'?' worth':''):englishPast(gloss);
      if(tense==='imperfect')phrase='used to '+(gloss==='can'?'be able to':gloss);
      if(tense==='future')phrase=(archaic?'wilt':'will')+' '+(gloss==='can'?'be able to':gloss);
      if(tense==='informalFuture')phrase=englishBe(subject,false)+' going to '+(gloss==='can'?'be able to':gloss);
      if(tense==='compoundPast') {aux=archaic?'hast':third?'has':'have';phrase=aux+' '+(usage.kind==='activity'?'been '+englishIng(gloss):englishParticiple(gloss));timeFrame=usage.kind==='telic'?' several times recently':' lately';}
      if(tense==='gerund') {var progressive={can:'able to',know:'learning',believe:'coming to believe',want:'starting to want',prefer:'coming to prefer',have:'getting','be worth':'proving to be worth',contain:'holding'};form=PT_IRREGULAR_VERBS.estar.present[subject.i]+' '+form;phrase=englishBe(subject,false)+' '+(progressive[gloss]||englishIng(gloss));}
      if(tense==='participle') {form=PT_IRREGULAR_VERBS.ter.imperfect[subject.i]+' '+form;phrase=(archaic?'hadst':'had')+' '+englishParticiple(gloss);}
      var ptComplement=usage.pt?' '+usage.pt:'',enComplement=usage.en?' '+usage.en:'';
      if(verb==='ser'&&(subject.i>=3||subject.pt==='a gente')){ptComplement=' bons amigos';enComplement=' good friends';}
      var stem=verb.slice(0,-2),ending=!PT_IRREGULAR_VERBS[verb]&&!PT_VERIFIED_PARADIGMS[verb]&&form.indexOf(stem)===0?form.slice(stem.length):null;
      return {verb:verb,tense:tense,subject:subject,english:en+' '+phrase+enComplement+timeFrame,target:subject.pt+' '+form+ptComplement,answer:form,ending:ending};
    }
    function eligibleLibraryVerbs(rows,family) {
      family=family||'all';
      return (rows||[]).filter(function(row){
        var verb=String(row.target||'').trim().toLowerCase(),cats=getWordCategories(row).map(function(c){return String(c).trim().toLowerCase();});
        if(!PT_IRREGULAR_VERBS[verb]&&!/^[a-záâãàéêíóôõúç]+(?:ar|er|ir)$/.test(verb)||family!=='all'&&verb.slice(-2)!==family)return false;
        if(cats.some(function(c){return /^(noun|nouns|substantivo|substantivos|proper noun|name|names)$/.test(c);}))return false;
        // Only reviewed built-in/verified paradigms enter practice. A Verb label alone is
        // not evidence that an unfamiliar word is regular (and weather verbs stay impersonal).
        return !!PT_IRREGULAR_VERBS[verb]||!!PT_REGULAR_VERBS[verb]||!!PT_VERIFIED_LIBRARY_VERBS[verb]||!!PT_VERIFIED_PARADIGMS[verb];
      });
    }
    function verbOfDay(date){var verbs=Object.keys(PT_IRREGULAR_VERBS);return verbs[Math.abs(Math.floor(new Date(date||Date.now()).getTime()/86400000))%verbs.length];}
    function choosePracticeVerb(pool,stars,random){
      var selected=pool.filter(function(v){return stars.indexOf(v)!==-1;});
      // Reserve exactly 30% for the selected group when both groups exist.
      var other=pool.filter(function(v){return selected.indexOf(v)===-1;});
      var group=selected.length&&other.length?(random()<0.3?selected:other):selected.length?selected:other;
      return group.length?group[Math.floor(random()*group.length)]:null;
    }
    function updatePracticeWeight(weights,verb,speed){var old=Number(weights[verb])||1;weights[verb]=Math.max(.25,Math.min(4,old*(speed==='slow'?1.25:.8)));return weights[verb];}
    function weightedVerb(pool,stars,weights,random){
      var selected=pool.filter(function(v){return stars.indexOf(v)!==-1;}),other=pool.filter(function(v){return selected.indexOf(v)===-1;});
      var group=selected.length&&other.length?(random()<.3?selected:other):selected.length?selected:other;
      if(!group.length)return null;var total=group.reduce(function(n,v){return n+(Number(weights[v])||1);},0),ticket=random()*total;
      for(var i=0;i<group.length;i++){ticket-=Number(weights[group[i]])||1;if(ticket<0)return group[i];}return group[group.length-1];
    }
    pack.irregularVerbs=PT_IRREGULAR_VERBS;pack.englishIrregulars=EN_IRREGULAR;pack.inflect=ptInflect;pack.makeConjQuestion=makeConjQuestion;
    pack.libraryVerbs=eligibleLibraryVerbs;pack.practicePool=practicePool;pack.verbOfDay=verbOfDay;pack.choosePracticeVerb=choosePracticeVerb;pack.updatePracticeWeight=updatePracticeWeight;pack.englishPast=englishPast;pack.englishParticiple=englishParticiple;
    var _conjScope='',_conjQ=null,_conjChecked=false,_conjHistory=[],_conjHistoryIndex=-1,_conjRecognition=null,_guestPractice={};
    function practiceSettings(){return ctx&&ctx.settings?ctx.settings():{};}
    function savePractice(key,value){if(ctx&&ctx.isGuest&&ctx.isGuest()){_guestPractice[key]=value;return;}if(ctx&&ctx.savePractice)ctx.savePractice(key,value);}
    function practiceValue(key,fallback){var s=practiceSettings();return Object.prototype.hasOwnProperty.call(_guestPractice,key)?_guestPractice[key]:s[key]===undefined?fallback:s[key];}
    function stopConjMic(){if(_conjRecognition){_conjRecognition.onend=null;_conjRecognition.abort();_conjRecognition=null;}var b=el('conj-mic');if(b)b.setAttribute('aria-pressed','false');}
    function conjMic(){
      stopConjMic();var Recognition=window.SpeechRecognition||window.webkitSpeechRecognition;
      if(!Recognition){var result=el('conj-result');if(result){result.style.display='block';result.textContent='Voice typing is unavailable in this browser.';}return;}
      var recognition=new Recognition();_conjRecognition=recognition;recognition.lang=practiceSettings().studyDir==='kh'?'en-US':pack.speechCode;recognition.interimResults=false;
      recognition.onresult=function(e){var inp=el('conj-input');if(inp&&e.results[0]&&e.results[0][0])inp.value=e.results[0][0].transcript;};
      recognition.onerror=function(){stopConjMic();};recognition.onend=function(){_conjRecognition=null;var b=el('conj-mic');if(b)b.setAttribute('aria-pressed','false');};
      try{recognition.start();var b=el('conj-mic');if(b)b.setAttribute('aria-pressed','true');}catch(e){stopConjMic();}
    }
    function practicePool(){
      var identity=ctx&&ctx.identity?ctx.identity():'';if(identity!==_conjScope){_conjScope=identity;_guestPractice={};_conjQ=null;_conjHistory=[];_conjHistoryIndex=-1;}
      _libraryGloss={};
      var family=practiceValue('conjFamily','all'),all=Object.keys(PT_REGULAR_VERBS).concat(Object.keys(PT_IRREGULAR_VERBS));
      if(ctx&&ctx.rows)eligibleLibraryVerbs(ctx.rows(),family).forEach(function(r){var v=String(r.target).trim().toLowerCase();if(all.indexOf(v)===-1){_libraryGloss[v]=String(r.english).replace(/^to /i,'');all.push(v);}});
      return all.filter(function(v,i,a){return a.indexOf(v)===i&&(family==='all'||v.slice(-2)===family);});
    }
    function newConjQ(){
      stopConjMic();var pool=practicePool(),stars=practiceValue('conjStars',[]).slice();if(practiceValue('conjDaily',false))stars.push(verbOfDay());
      var verb=weightedVerb(pool,stars,practiceValue('conjWeights',{}),Math.random),tense=practiceValue('conjTense','all');
      var forms=['present','preterite','imperfect','future','informalFuture','compoundPast','gerund','participle'];if(tense==='all')tense=forms[Math.floor(Math.random()*forms.length)];
      var subject=PT_PERSONS[Math.floor(Math.random()*PT_PERSONS.length)];
      _conjQ=verb?makeConjQuestion(verb,tense,subject):null;_conjChecked=false;
      if(_conjQ){_conjHistory=_conjHistory.slice(0,_conjHistoryIndex+1);_conjHistory.push(_conjQ);if(_conjHistory.length>100)_conjHistory.shift();_conjHistoryIndex=_conjHistory.length-1;}
      renderConjCard();
    }
    function renderConjCard(){
      var prompt=el('conj-prompt'),inp=el('conj-input'),res=el('conj-result'),btn=el('conj-check-btn'),scores=el('conj-scores');
      var reverse=practiceSettings().studyDir==='kh',ending=practiceValue('conjEnding',false)&&!reverse&&_conjQ&&_conjQ.ending!==null;
      if(prompt)prompt.innerHTML=_conjQ?'<div class="conj-verb">'+esc(_conjQ.verb)+'</div><p>'+esc(reverse?_conjQ.target:_conjQ.english)+'</p>'+(_conjQ.subject.context?'<small>'+esc(_conjQ.subject.context)+'</small>':''):'No verbs in this family.';
      if(inp){inp.value='';inp.disabled=!_conjQ;inp.placeholder=ending?'Type just the ending…':reverse?'English sentence…':'Verb form or full sentence…';}
      if(res){res.style.display='none';res.textContent='';}if(btn){btn.textContent='Next →';btn.disabled=!_conjQ;}if(scores)scores.hidden=true;
      var hint=el('conj-ending-hint');if(hint)hint.textContent=ending?'Stem: '+_conjQ.verb.slice(0,-2):practiceValue('conjEnding',false)?'Full form for this irregular or compound card.':'';
      if(_conjQ&&practiceSettings().tts!==false&&practiceSettings().autoSpeakFlip!==false&&reverse)ctx&&ctx.speak&&ctx.speak(_conjQ.target);
      if(_conjQ&&practiceValue('autoSpeechTyping',false))conjMic();
    }
    function checkConj(){
      if(_conjChecked){newConjQ();return;}if(!_conjQ){newConjQ();return;}stopConjMic();
      var inp=el('conj-input'),res=el('conj-result');if(!res)return;
      var reverse=practiceSettings().studyDir==='kh',ending=practiceValue('conjEnding',false)&&!reverse&&_conjQ.ending!==null;
      var answer=reverse?_conjQ.english:ending?_conjQ.ending:_conjQ.answer,value=inp?inp.value.trim():'';
      var m=value?answerMatch(value,answer):'empty';if(!reverse&&!ending&&value&&answerMatch(value,_conjQ.target)==='exact')m='exact';
      res.style.display='block';res.className='write-result '+(m==='exact'||m==='accent'?'correct':m==='empty'?'':'wrong');
      res.textContent=(m==='exact'?'✓ Correct! ':m==='accent'?'✓ Mind the accents: ':m==='empty'?'':'Answer: ')+(reverse?_conjQ.english:_conjQ.target);
      _conjChecked=true;if(inp)inp.disabled=true;var btn=el('conj-check-btn');if(btn)btn.textContent='Next →';
      var scores=el('conj-scores');if(scores)scores.hidden=practiceValue('conjMode','next')!=='speed';
      if(!reverse&&practiceSettings().tts!==false&&practiceSettings().autoSpeakFlip!==false)ctx&&ctx.speak&&ctx.speak(_conjQ.target);
    }
    function scoreConj(speed){if(!_conjChecked||!_conjQ)return;var weights=Object.assign({},practiceValue('conjWeights',{}));updatePracticeWeight(weights,_conjQ.verb,speed);savePractice('conjWeights',weights);newConjQ();}
    function swipeConj(delta){if(practiceValue('conjMode','next')!=='swipe'||Math.abs(delta)<45)return;if(!_conjChecked){checkConj();return;}if(delta>0){if(_conjHistoryIndex>0){_conjQ=_conjHistory[--_conjHistoryIndex];_conjChecked=false;renderConjCard();}return;}if(_conjHistoryIndex<_conjHistory.length-1){_conjQ=_conjHistory[++_conjHistoryIndex];_conjChecked=false;renderConjCard();}else newConjQ();}
    function setConjSetting(key,value){savePractice(key,value);newConjQ();}
    function toggleConjStar(verb){var stars=practiceValue('conjStars',[]).slice(),i=stars.indexOf(verb);if(i<0)stars.push(verb);else stars.splice(i,1);savePractice('conjStars',stars);renderConjLibrary();}
    function renderConjLibrary(){var host=el('conj-library');if(!host)return;var stars=practiceValue('conjStars',[]);host.innerHTML=practicePool().map(function(v){return '<button type="button" class="fcp-btn" aria-pressed="'+(stars.indexOf(v)!==-1)+'" onclick="toggleConjStar(\''+v+'\')">'+(stars.indexOf(v)!==-1?'★ ':'☆ ')+esc(v)+'</button>';}).join('');var d=el('conj-daily-label');if(d)d.textContent='Verb of the day: '+verbOfDay();}
    function mountConjStudy(){
      if(el('conj-study'))return;var writing=el('write-card');var wrap=document.querySelector('#page-study .study-wrap');if(!wrap)return;
      var section=document.createElement('section');section.id='conj-study';section.className='conj-study';section.innerHTML=PT_STUDY_HTML;
      var divider=Array.from(wrap.children).find(function(n){return n.classList.contains('study-divider');});
      if(divider)wrap.insertBefore(section,divider);else wrap.appendChild(section);
      ['conjMode','conjFamily','conjTense'].forEach(function(key){var node=el(key);if(node)node.value=practiceValue(key,key==='conjMode'?'next':'all');});
      ['conjEnding','conjDaily','autoSpeechTyping'].forEach(function(key){var node=el(key);if(node)node.checked=!!practiceValue(key,false);});
      var card=el('conj-prompt'),start=null;
      if(card){card.addEventListener('pointerdown',function(e){start={x:e.clientX,y:e.clientY};});card.addEventListener('pointerup',function(e){if(start&&Math.abs(e.clientY-start.y)<60&&Math.abs(e.clientX-start.x)>=45){window._conjSwiping=true;swipeConj(e.clientX-start.x);setTimeout(function(){window._conjSwiping=false;},0);}start=null;});card.addEventListener('pointercancel',function(){start=null;});}
      renderConjLibrary();newConjQ();
    }
    function renderConjReference(){
      var host=el('conj-full-table-body');if(!host)return;var verb=el('conj-ref-verb'),v=verb?verb.value:'falar';
      var forms=['present','preterite','imperfect','future','informalFuture','compoundPast','gerund','participle'];
      host.innerHTML=forms.map(function(t){return '<tr><th>'+esc(t.replace(/([A-Z])/g,' $1'))+'</th>'+[0,1,2,3,4,5].map(function(i){return '<td class="pt">'+esc(ptInflect(v,t,i))+'</td>';}).join('')+'</tr>';}).join('');
    }
    pack.mountStudy=mountConjStudy;pack.leaveStudy=stopConjMic;pack.enterStudy=function(){renderConjLibrary();newConjQ();};pack.renderConjReference=renderConjReference;pack.swipeConj=swipeConj;
    window.scoreConj=scoreConj;window.setConjSetting=setConjSetting;window.toggleConjStar=toggleConjStar;window.conjMic=conjMic;window.renderConjReference=renderConjReference;window.renderConjLibrary=renderConjLibrary;

    // ── Engine 5: Local deck + built-in offline mini dictionary ──
    var OFFLINE_DICT = [
      ['hello', 'olá', 'oh-LAH', 'Interjection'], ['thank you (male)', 'obrigado', 'oh-bree-GAH-doo', 'Phrase'],
      ['thank you (female)', 'obrigada', 'oh-bree-GAH-dah', 'Phrase'], ['yes', 'sim', 'SEENG', 'Particle'],
      ['no', 'não', 'NOWNG', 'Particle'], ['water', 'água', 'AH-gwah', 'Noun'], ['rice', 'arroz', 'ah-HOHS', 'Noun'],
      ['to eat', 'comer', 'koh-MEHR', 'Verb'], ['to drink', 'beber', 'beh-BEHR', 'Verb'], ['to go', 'ir', 'EER', 'Verb'],
      ['to come', 'vir', 'VEER', 'Verb'], ['to sleep', 'dormir', 'dohr-MEER', 'Verb'], ['to love', 'amar', 'ah-MAHR', 'Verb'],
      ['good', 'bom', 'BOHNG', 'Adjective'], ['big', 'grande', 'GRAHN-jee', 'Adjective'], ['small', 'pequeno', 'peh-KEH-noo', 'Adjective'],
      ['house', 'casa', 'KAH-zah', 'Noun'], ['friend', 'amigo', 'ah-MEE-goo', 'Noun'], ['mother', 'mãe', 'MYE', 'Noun'],
      ['father', 'pai', 'PIE', 'Noun'], ['I / me', 'eu', 'EH-oo', 'Pronoun'], ['you', 'você', 'voh-SEH', 'Pronoun'],
      ['today', 'hoje', 'OH-zhee', 'Adverb'], ['tomorrow', 'amanhã', 'ah-mahn-YAHNG', 'Adverb'],
      ['how much', 'quanto', 'KWAHN-too', 'Phrase'], ['delicious', 'gostoso', 'gohs-TOH-zoo', 'Adjective'],
      ['happy', 'feliz', 'feh-LEES', 'Adjective'], ['song', 'música', 'MOO-zee-kah', 'Noun'], ['to sing', 'cantar', 'kahn-TAHR', 'Verb'],
      ['book', 'livro', 'LEE-vroo', 'Noun'], ['money', 'dinheiro', 'jeen-YAY-roo', 'Noun'],
      ['please', 'por favor', 'pohr fah-VOHR', 'Phrase'], ['sorry', 'desculpa', 'jees-KOOL-pah', 'Phrase'], ['goodbye', 'tchau', 'CHOW', 'Phrase']
    ];

    function transLocalLookup(text, sl) {
      var q = dictNorm(text), hit = null;
      (allRows || []).some(function(r) {
        var k = dictNorm(r.target), en = dictNorm(r.english);
        if ((sl === 'pt' && k === q) || (sl !== 'pt' && en === q)) { hit = r; return true; }
        return false;
      });
      if (hit) return {
        translation: sl === 'pt' ? (hit.english || '') : (hit.target || ''),
        roman: hit.romanization || '', notes: hit.notes || '', category: getWordCategories(hit)[0],
        alts: [], pos: [], defs: hit.notes ? [{ pos: 'Your note', text: hit.notes }] : [], examples: [], confidence: 'In your deck', inDeck: true
      };
      var o = OFFLINE_DICT.filter(function(x) {
        return sl === 'pt' ? dictNorm(x[1]) === q : (dictNorm(x[0]) === q || dictNorm(x[0].replace(/^to /, '')) === q);
      })[0];
      if (o) return { translation: sl === 'pt' ? o[0] : o[1], roman: o[2], pos: [o[3]], alts: [], defs: [], examples: [], confidence: 'Offline dictionary' };
      return null;
    }

    // Portuguese is written with spaces, so no per-word segment breakdown is needed.
    function transSegmentInfo(word) {
      var r = transLocalLookup(word, 'pt');
      return r ? { en: r.translation, ro: r.roman || '', inDeck: !!r.inDeck } : { en: '', ro: '', inDeck: false };
    }

    // Portuguese already uses the Latin alphabet; no rule-based romanization.
    function transRomanize(text) {
      return '';
    }

    // ── Social register heuristics ──
    function transRegister(pt, defsText) {
      var t = String(defsText || '').toLowerCase(), s = String(pt || '').toLowerCase();
      if (/\bliterary\b|\bpoetic\b/.test(t)) return 'Literary';
      if (/\bformal\b|\bpolite\b/.test(t) || /(^|\s)(o senhor|a senhora|por gentileza|vossa)(\s|$)/.test(s)) return 'Polite/Formal';
      if (/\bslang\b|\bcolloquial\b/.test(t) || /(^|\s)(cara|beleza|valeu|massa|tá|pra|né)(\s|$|[.!?])/.test(s)) return 'Colloquial';
      if (/\binformal\b/.test(t) || /(^|\s)(tu|a gente)(\s|$)/.test(s)) return 'Casual';
      return '';
    }

    // ── Numbers ──
    var PT_UNITS = ['zero', 'um', 'dois', 'três', 'quatro', 'cinco', 'seis', 'sete', 'oito', 'nove', 'dez', 'onze', 'doze', 'treze', 'catorze', 'quinze', 'dezesseis', 'dezessete', 'dezoito', 'dezenove'];
    var PT_TENS = ['', '', 'vinte', 'trinta', 'quarenta', 'cinquenta', 'sessenta', 'setenta', 'oitenta', 'noventa'];
    var PT_HUNDREDS = ['', 'cento', 'duzentos', 'trezentos', 'quatrocentos', 'quinhentos', 'seiscentos', 'setecentos', 'oitocentos', 'novecentos'];
    function portugueseNumberWords(n) {
      n = Math.floor(Math.abs(n));
      if (n < 20) return PT_UNITS[n];
      if (n < 100) return PT_TENS[Math.floor(n / 10)] + (n % 10 ? ' e ' + PT_UNITS[n % 10] : '');
      if (n === 100) return 'cem';
      if (n < 1000) return PT_HUNDREDS[Math.floor(n / 100)] + (n % 100 ? ' e ' + portugueseNumberWords(n % 100) : '');
      if (n < 1e6) {
        var th = Math.floor(n / 1000), r = n % 1000;
        return (th === 1 ? 'mil' : portugueseNumberWords(th) + ' mil') + (r ? ((r < 100 || r % 100 === 0) ? ' e ' : ' ') + portugueseNumberWords(r) : '');
      }
      var m = Math.floor(n / 1e6), rest = n % 1e6;
      return (m === 1 ? 'um milhão' : portugueseNumberWords(m) + ' milhões') + (rest ? ' ' + portugueseNumberWords(rest) : '');
    }
    function transNumberInfo(text) {
      var m = String(text).match(/[0-9][0-9.,]*/);
      if (!m) return null;
      var arabic = m[0].replace(/[.,]/g, '');
      if (!arabic || arabic.length > 12) return null;
      var n = parseInt(arabic, 10);
      if (isNaN(n)) return null;
      return { arabic: arabic, portuguese: arabic, words: portugueseNumberWords(n) };
    }

    // ── Word segmentation ── (not needed for Portuguese)
    function transSegment(text) {
      return [];
    }
 pack.connect=function(c){ctx=c;};
 pack.renderReference=buildReferencePages;
 pack.offlineLookup=transLocalLookup;
 pack.romanize=transRomanize;pack.register=transRegister;pack.segment=transSegment;
 pack.numberInfo=function(text){var n=transNumberInfo(text);if(!n)return null;n.target=n.khmer||n.portuguese||n.arabic;return n;};
 pack.detectLanguage=function(s){
   var normalized = dictNorm(s), tokens = normalized.split(/[^a-zà-ÿ]+/).filter(Boolean);
   if (!normalized || /[^\p{Script=Latin}\p{M}\p{N}\p{P}\p{Z}\s]/u.test(normalized)) return false;
   if (OFFLINE_DICT.some(function(x){return dictNorm(x[1])===normalized;})) return true;
   var strong = ['não','você','vocês','obrigado','obrigada','português','estou','quero','preciso','tenho','amanhã','hoje','gosto','muito','nao','voce','voces','portugues','amanha','também','tambem','somos','estamos','posso','gostaria'];
   var english = ['the','this','that','please','want','need','with','hello','thanks','tomorrow','i','you','my','your','is','are','water','today','good','morning','thank'];
   var unrelated = ['hola','gracias','quiero','hoy','mañana','usted','ustedes','bonjour','merci','demain','je','veux','ciao','grazie'];
   var pt = tokens.filter(function(t){return strong.indexOf(t)!==-1;}).length;
   var en = tokens.filter(function(t){return english.indexOf(t)!==-1;}).length;
   if (en || tokens.some(function(t){return unrelated.indexOf(t)!==-1;})) return false;
   return pt > 0;
 };
 pack.referenceDeck=function(id){
 var list=id==='__cons__'?window._refCons:id==='__depvow__'?window._refDepVow:id==='__indvow__'?window._refIndVow:id==='__nums__'?window._refNums:id==='__diac__'?window._refDiac:null;
 if(!list)return null;return list.map(function(r){return {english:String(r.ro||r.n||r.s1||r.en||''),target:r.kh||r.pt||r.ch||r.char||String(r.n||''),romanization:r.ro||r.s1||'',notes:r.ex||r.word||'',category:'Reference',id:'ref_'+(r.kh||r.pt||r.n)};});};
 window.newConjQ=newConjQ;window.checkConj=checkConj;
 window.VOCAB_LANG=pack;
})();
