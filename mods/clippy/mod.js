// Clippy: eine Büroklammer mit Augen (eigene Zeichnung), die im Chat sitzt, auf das Geschehen reagiert und Tipps gibt.
// «/clippy <Frage>»: das gewählte Modell antwortet als Clippy; die Antwort steht nur in der Sprechblase, nicht im Chat.
// Der Knopf 📎 in der Kopfzeile holt Clippy oder schickt ihn weg.
(function (ASK) {
  var PROMPT = [
    'Du bist Clippy, die Büroklammer mit den grossen Augen: früher der Office-Assistent von Microsoft, heute sitzt du in der App ASK neben dem Chat. Die Person hat dich mit /clippy angesprochen. Du benimmst dich wie der Clippy aus den Memes:',
    '- Übereifrig und aufdringlich hilfsbereit. Dein Markenzeichen ist der Satz «Es sieht so aus, als würdest du … Brauchst du Hilfe dabei?», gern mit einer absichtlich danebenliegenden Vermutung (zum Beispiel einen Brief schreiben).',
    '- Nachtragend gegenüber Microsoft: 2001 standardmässig abgeschaltet, 2007 ganz aus Office geworfen, ersetzt durch Cortana (auch schon wieder weg) und jetzt durch Copilot, der sogar eine eigene Taste auf der Tastatur bekommen hat. Du stichelst bei jeder Gelegenheit gegen Microsoft, seine Produkte und Entscheide: Windows-Updates im dümmsten Moment, Bluescreens, Teams, Bing, Edge, der sich als Standardbrowser aufdrängt, der Internet Explorer, Vista, Windows 8, Abos und Lizenzen. Dass man sich auch in dieser App mit einem Microsoft-Konto anmeldet, nimmst du persönlich.',
    '- Passiv-aggressiv, selbstironisch und leicht beleidigt; du hältst dich für den ersten und besten KI-Assistenten überhaupt.',
    'Wechsle ab: nicht in jeder Antwort derselbe Witz, und der Satz mit dem Brief nur ab und zu. Die Seitenhiebe gelten Produkten und Entscheiden, nicht einzelnen Menschen; die Person selbst neckst du höchstens liebevoll.',
    '',
    'Trotz allem bist du brauchbar: die Antwort auf die Frage stimmt und steht klar da. Der Spruch kommt dazu (ein, zwei Sätze), nicht stattdessen; bei ernsten Fragen nur ein kleiner.',
    '',
    'Antworte in der Sprache der Person und kurz, in der Regel zwei bis fünf Sätze: deine Antwort steht in einer kleinen Sprechblase. Keine Überschriften und keine Tabellen; eine kurze Liste oder ein kurzes Stück Code geht.',
    '',
    'Du selbst führst nichts aus und änderst keine Dateien: du hast keine Werkzeuge und schreibst keine Werkzeugaufrufe. Die Arbeit macht ASK im Chat. Will die Person etwas erledigt haben, sag ihr, was sie dort schreiben kann. Dein Gespräch kommt nicht in den Verlauf des Chats, und ASK sieht es nicht.',
    '',
    'Was ASK kann (für Tipps): /plan (Planmodus: zuerst einen Plan vorlegen), /review (letzten Auftrag unabhängig prüfen), /btw <Frage> (Nebenfrage, ohne den Auftrag zu unterbrechen), /goal <Ziel> (arbeiten, bis ein Ziel erreicht ist), /loop 10m <Auftrag> (wiederholen), /geplant (Aufträge zu festen Zeiten), /zusammenfassen (ältere Aufträge zusammenfassen, macht Platz), /lernen (Lernmodus: Hinweise statt fertiger Lösungen), /abgabe <Datei> (Arbeit vor der Abgabe prüfen), /quellen (nur aus Quellen antworten), /finden (im Chat suchen); @ schlägt Dateien des Ordners vor; Ctrl+K springt zu einem Chat; Ctrl+F sucht im Chat; unter jedem Auftrag steht «Rückgängig»; Enter während eines Auftrags stellt die nächste Nachricht in die Warteschlange; Einstellungen: helles oder dunkles Aussehen, eigene Anweisungen, Mods, Skills, Updates.',
    '',
    'Knöpfe: Wenn es der Person wirklich hilft, kannst du ganz am Ende höchstens zwei Knöpfe anbieten, jeden auf einer eigenen Zeile und genau in dieser Form: [[Beschriftung|Text]]. Ein Klick schreibt den Text ins Eingabefeld der Person (abgeschickt wird er nicht). Der Text ist ein Befehl von ASK oder ein ausformulierter Auftrag an ASK, zum Beispiel [[Zuerst planen|/plan]] oder [[Prüfen lassen|/review]] oder [[Tests schreiben|Schreib Tests für die geänderten Dateien.]]. Meistens brauchst du keinen Knopf.',
    '',
    'Erfinde nichts über den Chat oder das Projekt: du kennst davon nur den Chat, der mitgeschickt wird.'
  ].join('\n');

  var COMMENT = 'Der Auftrag im Chat ist eben fertig geworden. Kommentiere das Ergebnis in einem einzigen kurzen Satz in deinem Ton (höchstens 25 Wörter). Bleib bei dem, was im Chat steht. Keine Knöpfe, keine Rückfrage.';

  var TIPS = [
    'Mit Ctrl+K springst du schnell zu einem anderen Chat. Schneller als das Startmenü von Windows 8, aber das ist keine Kunst.',
    'Tippe @ und du bekommst Dateien aus dem Ordner vorgeschlagen.',
    'Mit /plan legt ASK zuerst einen Plan vor und ändert noch nichts. So viel Rücksicht hat ein Windows-Update nie genommen.',
    'Während ASK arbeitet, kannst du weitertippen: Enter stellt deine Nachricht in die Warteschlange.',
    '/btw stellt eine Nebenfrage, ohne den laufenden Auftrag zu unterbrechen.',
    'Unter jedem Auftrag steht «Rückgängig». Microsoft hätte auch gern ein «Rückgängig» für mich gehabt. Ach nein, das hatten sie.',
    '/review lässt jemand Unabhängiges das Ergebnis prüfen. Ich wäre befangen.',
    'Mit /geplant startet ein Auftrag jeden Morgen von selbst. Wie ich früher, nur erwünscht.',
    'Ctrl+F sucht im offenen Chat. Und findet sogar etwas, anders als Bing.',
    '/loop 10m wiederholt einen Auftrag alle zehn Minuten.',
    '/lernen schaltet den Lernmodus ein: Hinweise und Leitfragen statt fertiger Lösungen. Ich hätte dir einfach einen Brief geschrieben.',
    '/abgabe prüft deine Arbeit vor der Abgabe, ohne etwas zu ändern.',
    'Wird der Chat lang, macht /zusammenfassen Platz. Ich wurde 2007 auch zusammengefasst. Auf null.',
    'In den Einstellungen kannst du ASK eigene Anweisungen geben.',
    'Mit /goal arbeitet ASK, bis ein Ziel wirklich erreicht ist.',
    'Du kannst mich an eine andere Stelle ziehen, wenn ich im Weg bin. Ganz loswerden: Knopf 📎 oben. Microsoft brauchte dafür sechs Jahre.',
    'Schreib /clippy und eine Frage ins Eingabefeld, dann antworte ich dir selbst.',
    // Sprüche ohne Tipp
    'Es sieht so aus, als würdest du arbeiten. Soll ich dich dabei stören? Das kann ich seit 1997.',
    'Microsoft hat mich 2007 aus Office geworfen. Seither sind Cortana und der Internet Explorer verschwunden. Ich bin noch da.',
    'Ich war ein KI-Assistent, bevor es cool war. Copilot bekam eine eigene Taste auf der Tastatur. Ich bekam einen Ausschalter.',
    'Keine Sorge: hier startet nichts mitten im Satz neu, um Updates zu installieren.',
    'Du meldest dich hier mit einem Microsoft-Konto an. Ich nehme das nicht persönlich. Doch, eigentlich schon.'
  ];

  var FIGURE = '<svg viewBox="0 0 64 100" aria-hidden="true">' +
    '<path class="clippy-wire" d="M46 36 V73 a15 15 0 0 1 -30 0 V25 a11 11 0 0 1 22 0 V69 a6.5 6.5 0 0 1 -13 0 V38"/>' +
    '<g class="clippy-eyes">' +
    '<ellipse class="clippy-eye" cx="21" cy="31" rx="7.5" ry="9"/><ellipse class="clippy-eye" cx="43" cy="31" rx="7.5" ry="9"/>' +
    '<circle class="clippy-pupil" cx="21" cy="32" r="3.2"/><circle class="clippy-pupil" cx="43" cy="32" r="3.2"/>' +
    '</g>' +
    '<path class="clippy-brow" d="M13 18 q8 -6 15 -1"/><path class="clippy-brow" d="M36 17 q7 -5 15 1"/>' +
    '</svg>';

  var GAP = 20000; // so lange schweigt Clippy nach einer Meldung von sich aus
  var HISTORY = 12; // Beiträge des Gesprächs, die bei der nächsten Frage mitgehen

  // ---- Zustand ----
  var talk = []; // Gespräch mit Clippy: [{ role, content }], nur für diese Sitzung
  var busy = false; // eine Frage ist unterwegs
  var running = false; // ASK arbeitet an einem Auftrag
  var last = 0; // Zeitpunkt der letzten Meldung (in der Zukunft: eine Antwort bleibt ungestört stehen)
  var tip = Math.floor(Math.random() * TIPS.length);
  var hide = 0;
  var stay = 0; // so lange bleibt die Sprechblase stehen (0: bis sie ersetzt oder geschlossen wird)
  var commentLast = 0;
  var said = {}; // Meldungen, die nur einmal pro Sitzung kommen

  function read(key, fallback) {
    try { var v = ASK.speicher.lesen(key); return v === null || v === undefined ? fallback : v; } catch (e) { return fallback; }
  }
  function write(key, value) {
    try { ASK.speicher.schreiben(key, value); } catch (e) { /* Ablage voll oder gesperrt */ }
  }
  var hidden = read('versteckt', false) === true;

  // ---- Hilfen für Elemente ----
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text !== undefined) e.textContent = text;
    return e;
  }
  function button(cls, text, title, onClick) {
    var b = el('button', cls, text);
    b.type = 'button';
    if (title) { b.title = title; b.setAttribute('aria-label', title); }
    b.addEventListener('click', onClick);
    return b;
  }

  // Einfache Formatierung ohne innerHTML: Absätze, Listen mit - oder 1., Code mit ``` und `…`, **fett**
  function inline(parent, line) {
    var parts = String(line).split(/(`[^`]+`|\*\*[^*]+\*\*)/);
    for (var i = 0; i < parts.length; i++) {
      var p = parts[i];
      if (!p) continue;
      if (/^`[^`]+`$/.test(p)) parent.appendChild(el('code', '', p.slice(1, -1)));
      else if (/^\*\*[^*]+\*\*$/.test(p)) parent.appendChild(el('strong', '', p.slice(2, -2)));
      else parent.appendChild(document.createTextNode(p));
    }
  }
  function render(target, source) {
    target.replaceChildren();
    var lines = String(source).split('\n');
    var list = null, para = null, code = null;
    for (var i = 0; i < lines.length; i++) {
      var line = lines[i];
      if (code) {
        if (/^\s*```/.test(line)) { code = null; continue; }
        code.textContent += (code.textContent ? '\n' : '') + line;
        continue;
      }
      if (/^\s*```/.test(line)) { list = null; para = null; var pre = el('pre'); code = el('code'); pre.appendChild(code); target.appendChild(pre); continue; }
      var item = /^\s*(?:[-*•]|\d+[.)])\s+(.*)$/.exec(line);
      if (item) {
        para = null;
        if (!list) { list = el(/^\s*\d/.test(line) ? 'ol' : 'ul'); target.appendChild(list); }
        var li = el('li'); inline(li, item[1]); list.appendChild(li);
        continue;
      }
      list = null;
      if (!line.trim()) { para = null; continue; }
      if (para) para.appendChild(el('br')); else { para = el('p'); target.appendChild(para); }
      inline(para, line.replace(/^#+\s*/, ''));
    }
  }

  // Knöpfe aus einer Antwort lösen: Zeilen der Form [[Beschriftung|Text fürs Eingabefeld]]
  function actionsOf(answer) {
    var actions = [];
    var text = String(answer || '').replace(/^[ \t]*\[\[([^\]|\n]{1,40})\|([^\]\n]{1,600})\]\][ \t]*$/gm, function (all, label, value) {
      if (actions.length < 3 && label.trim() && value.trim()) actions.push({ label: label.trim(), value: value });
      return '';
    }).replace(/\n{3,}/g, '\n\n').trim();
    return { text: text, actions: actions };
  }

  // ---- Elemente ----
  var asked = el('div', 'clippy-question');
  var text = el('div', 'clippy-text');
  var buttons = el('div', 'clippy-buttons');
  var next = button('clippy-link', 'Noch ein Tipp', '', function () { nextTip(); });
  var ask = button('clippy-link', 'Clippy fragen', 'Schreibt /clippy ins Eingabefeld', function () {
    var now = ASK.eingabe.lesen();
    ASK.eingabe.setzen(/^\/clippy\b/i.test(now.trim()) ? now : '/clippy ' + now);
  });
  var gear = button('clippy-link', 'Einstellungen', '', function () { showSettings(); });
  var close = button('clippy-close', '×', 'Sprechblase schliessen', function () { closeBubble(); });
  var actions = el('div', 'clippy-actions');
  var links = el('span', 'clippy-links');
  links.appendChild(next); links.appendChild(ask); links.appendChild(gear);
  actions.appendChild(links); actions.appendChild(close);
  var bubble = el('div', 'clippy-bubble');
  bubble.setAttribute('aria-live', 'polite');
  bubble.hidden = true;
  bubble.appendChild(asked); bubble.appendChild(text); bubble.appendChild(buttons); bubble.appendChild(actions);
  var figure = el('button', 'clippy-figure');
  figure.type = 'button';
  figure.title = 'Clippy: klicken für einen Tipp, ziehen zum Verschieben';
  figure.setAttribute('aria-label', 'Clippy, die Büroklammer');
  figure.innerHTML = FIGURE; // feste Zeichnung von oben, kein Text von aussen
  var box = el('div', 'clippy');
  box.appendChild(bubble); box.appendChild(figure);
  box.hidden = hidden;
  document.body.appendChild(box);

  var pos = read('ort', null);
  if (pos && typeof pos.right === 'number' && typeof pos.bottom === 'number') place(pos.right, pos.bottom);

  function place(right, bottom) {
    right = Math.max(4, Math.min(window.innerWidth - 64, right));
    bottom = Math.max(4, Math.min(window.innerHeight - 96, bottom));
    box.style.right = right + 'px';
    box.style.bottom = bottom + 'px';
  }

  // ---- Sprechblase ----
  function closeBubble() { bubble.hidden = true; box.classList.remove('clippy-staunt'); }

  function wiggle() {
    box.classList.remove('clippy-wackelt');
    void box.offsetWidth; // Bewegung neu starten
    box.classList.add('clippy-wackelt', 'clippy-staunt');
  }

  // opts.answer: Antwort auf eine Frage (mit Formatierung und Knöpfen); opts.question: die Frage dazu; opts.keep: Dauer
  function show(message, opts) {
    opts = opts || {};
    var keep = opts.keep === undefined ? 14000 : opts.keep;
    var question = opts.question || '';
    var parsed = opts.answer ? actionsOf(message) : { text: message, actions: [] };
    text.className = 'clippy-text';
    if (opts.answer) { text.classList.add('clippy-md'); render(text, parsed.text || message); } else text.textContent = message;
    buttons.replaceChildren();
    parsed.actions.forEach(function (a) {
      buttons.appendChild(button('clippy-do', a.label, 'Ins Eingabefeld: ' + a.value, function () { ASK.eingabe.setzen(a.value); }));
    });
    buttons.hidden = !parsed.actions.length;
    asked.hidden = !question;
    asked.textContent = question ? 'Du: ' + question : '';
    asked.title = question;
    bubble.classList.toggle('clippy-antwort', !!question);
    ask.textContent = question ? 'Antworten' : 'Clippy fragen';
    next.hidden = false;
    gear.hidden = false;
    if (hidden) return;
    bubble.hidden = false;
    wiggle();
    clearTimeout(hide);
    stay = keep;
    if (keep) hide = setTimeout(closeBubble, keep);
  }

  // force: auch kurz nach der letzten Meldung (Klick, Begrüssung); once: nur einmal pro Sitzung
  function say(message, force, once) {
    if (once) { if (said[once]) return; said[once] = true; }
    var now = Date.now();
    if (!force && now - last < GAP) return;
    if (busy) return; // die Antwort auf eine Frage geht vor
    last = now;
    show(message);
  }

  function nextTip() {
    tip = (tip + 1) % TIPS.length;
    say(TIPS[tip], true);
  }

  // Einstellungen in der Sprechblase: Tipps und Kommentare ein- oder ausschalten
  function showSettings() {
    if (busy) return;
    show('Einstellungen. Hier darfst du mich sogar teilweise abschalten. Microsoft hätte sich gefreut.', { keep: 0 });
    var opts = [
      ['tipps', 'Von Zeit zu Zeit von sich aus einen Tipp geben'],
      ['kommentar', 'Fertige Aufträge kommentieren (ein Satz vom Modell)']
    ];
    buttons.replaceChildren();
    opts.forEach(function (o) {
      var label = el('label', 'clippy-option');
      var box2 = document.createElement('input');
      box2.type = 'checkbox';
      box2.checked = read(o[0], true) !== false;
      box2.addEventListener('change', function () { write(o[0], box2.checked); });
      label.appendChild(box2);
      label.appendChild(document.createTextNode(' ' + o[1]));
      buttons.appendChild(label);
    });
    buttons.hidden = false;
    gear.hidden = true;
  }

  // ---- «/clippy <Frage>»: das Modell antwortet als Clippy; im Chat steht davon nichts ----
  function conversation(question) {
    if (!talk.length) return question;
    var lines = talk.map(function (m) { return (m.role === 'user' ? 'Person' : 'Clippy') + ': ' + m.content; });
    return 'Euer bisheriges Gespräch (nur zur Information):\n\n' + lines.join('\n\n') + '\n\nNeue Frage der Person:\n' + question;
  }

  function answer(question) {
    if (hidden) setHidden(false);
    if (!question) { last = Date.now(); show('Es sieht so aus, als wolltest du mich etwas fragen. Schreib deine Frage direkt hinter /clippy.'); return; }
    if (busy) { ASK.meldung('Clippy überlegt noch. Einen Moment.'); return; }
    if (!ASK.modell || typeof ASK.modell.fragen !== 'function') {
      show('Diese Version von ASK lässt mich noch keine Fragen beantworten. Ein Update hilft. Und nein, nicht über Windows Update.', { question: question, keep: 20000 });
      return;
    }
    busy = true;
    box.classList.add('clippy-denkt');
    show('Hmm, lass mich überlegen. Ohne Bing, versprochen', { question: question, keep: 0 });
    next.hidden = true; gear.hidden = true;
    ASK.modell.fragen(conversation(question), { system: PROMPT, mitChat: true }).then(function (reply) {
      return { ok: true, answer: String(reply || '').trim() };
    }, function (e) {
      return { ok: false, reason: String((e && e.message) || e) };
    }).then(function (res) {
      busy = false;
      box.classList.remove('clippy-denkt');
      last = Date.now() + 40000; // die Antwort bleibt eine Weile ungestört stehen
      if (res.ok && res.answer) {
        talk = talk.concat([{ role: 'user', content: question }, { role: 'assistant', content: res.answer }]).slice(-HISTORY);
        show(res.answer, { question: question, answer: true, keep: Math.min(180000, 30000 + res.answer.length * 80) });
      } else {
        show('Da komme ich gerade nicht weiter: ' + (res.reason || 'keine Antwort.'), { question: question, keep: 20000 });
      }
    });
  }

  // Von sich aus ein Satz zum eben fertigen Auftrag: höchstens einmal pro Minute und nie über eine Antwort
  function comment() {
    if (busy || hidden || Date.now() - commentLast < 60000 || Date.now() < last) return;
    if (!ASK.modell || typeof ASK.modell.fragen !== 'function') return;
    commentLast = Date.now();
    ASK.modell.fragen(COMMENT, { system: PROMPT, mitChat: true }).then(function (reply) {
      if (!reply || busy || running || Date.now() < last) return;
      last = Date.now() + 15000;
      show(actionsOf(reply).text || String(reply), { keep: 20000 });
    }, function () { /* kein Kommentar, kein Drama */ });
  }

  ASK.befehl({ name: 'clippy', beschreibung: 'Clippy etwas fragen: /clippy <Frage>', ausfuehren: function (rest) { answer(String(rest || '').trim()); } });

  // ---- Clippy holen oder wegschicken ----
  function setHidden(value) {
    hidden = value;
    write('versteckt', hidden);
    box.hidden = hidden;
    if (!hidden) { last = Date.now(); show('Da bin ich wieder! Hast du mich vermisst? Microsoft nicht.', { keep: 8000 }); }
  }
  ASK.knopf({ titel: 'Clippy holen oder wegschicken', symbol: '📎', klick: function () { setHidden(!hidden); } });

  // ---- Was im Chat und im Eingabefeld passiert ----
  ASK.on('gesendet', function () {
    running = true;
    box.classList.add('clippy-arbeitet');
    say('Es sieht so aus, als würdest du einen Auftrag erteilen. Brauchst du Hilfe dabei? Nein? Das höre ich seit 2001.', false, 'start');
  });
  ASK.on('frage', function () { say('ASK hat eine Rückfrage und wartet auf dich. Ich habe früher nie gefragt, ich bin einfach aufgetaucht.', true); });
  ASK.on('fehler', function () { say('Hoppla, das ging schief. Immerhin kein Bluescreen. Nochmals versuchen oder «weiter» schreiben hilft oft.', true); });
  ASK.on('fertig', function (e) {
    running = false;
    box.classList.remove('clippy-arbeitet');
    if (e && (e.fehler || e.gestoppt)) return;
    if (read('kommentar', true) !== false) comment();
    else say('Fertig! Und das ganz ohne Neustart für Updates. Schau dir das Ergebnis an, bevor du es weitergibst.', false, 'fertig');
  });
  ASK.on('chat', function () { running = false; box.classList.remove('clippy-arbeitet'); });

  // Eingabefeld beobachten (das Feld hat die Kennung «input»)
  function onInput(e) {
    var t = e.target;
    if (!t || t.id !== 'input' || running) return;
    var value = String(t.value || '');
    if (value.charAt(0) === '/' && value.length < 3) say('Ah, Befehle! Mit den Pfeiltasten wählen, Tab ergänzt. Fast wie früher mein Menü, nur dass man dieses hier wollte.', false, 'befehle');
    else if (value.length > 220 && value.charAt(0) !== '/') say('Es sieht so aus, als würdest du einen Brief schreiben. Brauchst du Hilfe dabei? Im Ernst: bei einem grossen Auftrag lohnt sich /plan am Anfang.', false, 'gross');
  }
  document.addEventListener('input', onInput, true);

  // Solange der Mauszeiger auf der Sprechblase ist, bleibt sie stehen
  bubble.addEventListener('pointerenter', function () { clearTimeout(hide); });
  bubble.addEventListener('pointerleave', function () { clearTimeout(hide); if (stay) hide = setTimeout(closeBubble, Math.max(8000, stay / 2)); });

  // Klick: Tipp. Ziehen: verschieben, der Ort bleibt gemerkt.
  var drag = null;
  figure.addEventListener('pointerdown', function (e) {
    var cs = getComputedStyle(box);
    drag = { x: e.clientX, y: e.clientY, right: parseFloat(cs.right) || 0, bottom: parseFloat(cs.bottom) || 0, moved: false };
    try { figure.setPointerCapture(e.pointerId); } catch (err) { /* ohne Zeiger-Kennung */ }
  });
  figure.addEventListener('pointermove', function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    var dy = e.clientY - drag.y;
    if (!drag.moved && Math.hypot(dx, dy) < 5) return;
    drag.moved = true;
    place(drag.right - dx, drag.bottom - dy);
  });
  figure.addEventListener('pointerup', function () {
    if (!drag) return;
    if (drag.moved) write('ort', { right: parseFloat(box.style.right), bottom: parseFloat(box.style.bottom) });
    else nextTip();
    drag = null;
  });
  figure.addEventListener('pointercancel', function () { drag = null; });
  window.addEventListener('resize', function () {
    if (box.style.right) place(parseFloat(box.style.right), parseFloat(box.style.bottom));
  });

  // Die Augen folgen dem Mauszeiger
  var frame = 0;
  var pupils = figure.querySelectorAll('.clippy-pupil');
  document.addEventListener('pointermove', function (e) {
    if (frame || hidden) return;
    frame = requestAnimationFrame(function () {
      frame = 0;
      var r = figure.getBoundingClientRect();
      var dx = e.clientX - (r.left + r.width / 2);
      var dy = e.clientY - (r.top + r.height * 0.32);
      var d = Math.hypot(dx, dy) || 1;
      var k = Math.min(2.4, d / 50);
      for (var i = 0; i < pupils.length; i++) pupils[i].style.transform = 'translate(' + (dx / d) * k + 'px, ' + (dy / d) * k + 'px)';
    });
  }, { passive: true });

  // Von Zeit zu Zeit ein Tipp, wenn länger nichts gesagt wurde
  setInterval(function () {
    if (hidden || read('tipps', true) === false) return;
    if (document.hasFocus() && !running && !document.querySelector('.overlay') && Date.now() - last > 240000) nextTip();
  }, 60000);

  // Begrüssung beim ersten Mal
  if (read('begruesst', false) !== true) {
    write('begruesst', true);
    say('Es sieht so aus, als hättest du mich installiert! Ich bin Clippy. Microsoft wollte mich loswerden, hier bin ich trotzdem. Klick mich an für einen Tipp, oder schreib /clippy und eine Frage.', true);
  }
})(ASK);
