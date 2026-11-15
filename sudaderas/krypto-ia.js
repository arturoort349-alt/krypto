/* KRYPTO IA — chat flotante para la página. Habla con el bot en Cloudflare. */
(function () {
  "use strict";
  var API = "https://krypto-bot.krypto-bot-whatsapp.workers.dev/chat";
  var WA = "522223394256";
  var LOGO = (document.querySelector('link[rel="icon"]') || {}).href ? "img/logo.png" : "img/logo.png";
  var CHIPS = ["¿Cuánto cuesta la playera?", "¿Cuándo sale el drop?", "¿Qué talla soy?", "¿Hacen envíos?"];

  var css = `
  .kia-fab{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:9998;display:flex;align-items:center;gap:12px;padding:6px 20px 6px 6px;border:0;border-radius:999px;cursor:pointer;color:#f4f4f6;font-family:Inter,system-ui,sans-serif;isolation:isolate;background:#08080a;box-shadow:0 18px 50px rgba(0,0,0,.65),0 0 40px rgba(200,210,230,.10);transition:transform .3s cubic-bezier(.2,.8,.2,1),box-shadow .3s}
  .kia-fab::before{content:"";position:absolute;inset:-1.5px;border-radius:inherit;z-index:-2;background:conic-gradient(from var(--kia-a,0deg),#5d5d63,#ffffff 12%,#8d8d94 25%,#2a2a2e 40%,#e9e9ee 55%,#6c6c72 70%,#ffffff 85%,#5d5d63);animation:kia-spin 4s linear infinite}
  .kia-fab::after{content:"";position:absolute;inset:1px;border-radius:inherit;z-index:-1;background:radial-gradient(140% 120% at 0% 0%,#26262b 0%,#0b0b0d 55%)}
  @property --kia-a{syntax:"<angle>";inherits:false;initial-value:0deg}
  @keyframes kia-spin{to{--kia-a:360deg}}
  .kia-fab:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 22px 60px rgba(0,0,0,.7),0 0 60px rgba(220,228,245,.18)}
  .kia-orb{width:52px;height:52px;border-radius:50%;flex:none;position:relative;display:grid;place-items:center;background:radial-gradient(circle at 50% 45%,#1d1d22,#050506 70%);box-shadow:inset 0 0 0 1px rgba(255,255,255,.14),0 0 22px rgba(255,255,255,.08)}
  .kia-orb img{width:44px;filter:drop-shadow(0 0 6px rgba(255,255,255,.45));animation:kia-float 3.2s ease-in-out infinite}
  @keyframes kia-float{50%{transform:translateY(-2px) rotate(-6deg)}}
  .kia-orb::after{content:"";position:absolute;inset:-4px;border-radius:50%;border:1px solid rgba(255,255,255,.35);animation:kia-ring 2.6s ease-out infinite}
  @keyframes kia-ring{0%{transform:scale(.92);opacity:.9}100%{transform:scale(1.35);opacity:0}}
  .kia-fab .t{display:grid;text-align:left;line-height:1.15}
  .kia-fab .t b{font:800 15px Unbounded,system-ui,sans-serif;letter-spacing:.06em;background:linear-gradient(100deg,#8b8b92 0%,#ffffff 25%,#a3a3aa 45%,#ffffff 65%,#8b8b92 100%);background-size:220% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;animation:kia-sheen 5s linear infinite}
  @keyframes kia-sheen{to{background-position:-220% 0}}
  .kia-fab .t small{display:flex;align-items:center;gap:6px;margin-top:4px;font:500 11.5px Inter,system-ui,sans-serif;color:#a4a4ad}
  .kia-fab .t small i{width:7px;height:7px;border-radius:50%;background:#5fd38a;box-shadow:0 0 8px #5fd38a}
  .kia-tease{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(92px + env(safe-area-inset-bottom,0px));z-index:9998;max-width:250px;padding:12px 34px 12px 14px;border-radius:16px 16px 4px 16px;background:rgba(14,14,17,.92);backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);border:1px solid rgba(255,255,255,.14);color:#ededf1;font:500 13.5px/1.4 Inter,system-ui,sans-serif;box-shadow:0 14px 40px rgba(0,0,0,.55);cursor:pointer;animation:kia-in .35s cubic-bezier(.2,.8,.2,1)}
  .kia-tease[hidden]{display:none!important}
  .kia-tease button{position:absolute;top:6px;right:6px;width:22px;height:22px;border:0;border-radius:50%;background:rgba(255,255,255,.08);color:#bdbdc4;cursor:pointer;font-size:13px;line-height:1}
  .kia-panel{position:fixed;right:max(18px,env(safe-area-inset-right,0px));bottom:calc(18px + env(safe-area-inset-bottom,0px));z-index:9999;width:min(400px,calc(100vw - 36px));height:min(620px,calc(100vh - 110px));display:flex;flex-direction:column;border-radius:22px;overflow:hidden;border:1px solid rgba(255,255,255,.14);background:linear-gradient(180deg,rgba(18,18,21,.94),rgba(8,8,10,.96));backdrop-filter:blur(18px);-webkit-backdrop-filter:blur(18px);box-shadow:0 30px 80px rgba(0,0,0,.7);color:#f2f2f4;padding:0;margin:0;font:14.5px/1.5 Inter,system-ui,sans-serif;transform-origin:bottom right;animation:kia-in .28s cubic-bezier(.2,.8,.2,1)}
  @keyframes kia-in{from{opacity:0;transform:translateY(12px) scale(.96)}to{opacity:1;transform:none}}
  .kia-panel[hidden],.kia-fab[hidden]{display:none!important}
  .kia-head{display:flex;align-items:center;gap:11px;padding:14px 14px 12px 16px;border-bottom:1px solid rgba(255,255,255,.08);background:radial-gradient(120% 140% at 0% 0%,rgba(255,255,255,.08),transparent 60%)}
  .kia-head img{width:44px;mix-blend-mode:screen}
  .kia-head b{display:block;font:800 14px Unbounded,system-ui,sans-serif;letter-spacing:.06em;background:linear-gradient(100deg,#8a8a90,#fff 30%,#a5a5ac 55%,#fff 80%);-webkit-background-clip:text;background-clip:text;color:transparent}
  .kia-head span{display:flex;align-items:center;gap:6px;font-size:11.5px;color:#9a9aa3}
  .kia-head span i{width:7px;height:7px;border-radius:50%;background:#5fd38a;box-shadow:0 0 8px #5fd38a}
  .kia-x{margin-left:auto;width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.12);background:transparent;color:#cfcfd5;cursor:pointer;font-size:18px;line-height:1}
  .kia-log{flex:1;overflow:auto;padding:16px 14px;display:flex;flex-direction:column;gap:10px;scroll-behavior:smooth}
  .kia-m{max-width:86%;padding:10px 13px;border-radius:16px;white-space:pre-wrap;overflow-wrap:anywhere;animation:kia-in .25s ease-out}
  .kia-m.bot{align-self:flex-start;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.09);border-bottom-left-radius:5px}
  .kia-m.me{align-self:flex-end;background:linear-gradient(160deg,#eceef1,#b9bec6);color:#0b0b0d;border-bottom-right-radius:5px}
  .kia-dots{display:inline-flex;gap:4px}.kia-dots i{width:6px;height:6px;border-radius:50%;background:#cfd3d9;animation:kia-dot 1.2s infinite}
  .kia-dots i:nth-child(2){animation-delay:.15s}.kia-dots i:nth-child(3){animation-delay:.3s}
  @keyframes kia-dot{0%,60%,100%{opacity:.25}30%{opacity:1}}
  .kia-chips{display:flex;flex-wrap:wrap;gap:7px;padding:0 14px 10px}
  .kia-chip{border:1px solid rgba(255,255,255,.16);background:rgba(255,255,255,.03);color:#e8e8ec;border-radius:999px;padding:6px 12px;font:500 12.5px Inter,system-ui,sans-serif;cursor:pointer}
  .kia-chip:hover{border-color:rgba(255,255,255,.4)}
  .kia-wa{display:flex;align-items:center;justify-content:center;gap:8px;margin:0 14px 10px;padding:10px;border-radius:12px;border:1px solid rgba(95,211,138,.35);color:#5fd38a;text-decoration:none;font:600 13px Inter,system-ui,sans-serif;transition:all .25s}
  .kia-wa.hot{background:#5fd38a;color:#06240f;border-color:#5fd38a;box-shadow:0 0 24px rgba(95,211,138,.35)}
  .kia-wa svg{width:16px;height:16px;fill:currentColor}
  .kia-form{display:flex;gap:8px;padding:10px 12px 12px;border-top:1px solid rgba(255,255,255,.08)}
  .kia-form input{flex:1;min-width:0;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.12);border-radius:12px;color:#f2f2f4;padding:11px 13px;font:15px Inter,system-ui,sans-serif;outline:none}
  .kia-form input:focus{border-color:rgba(255,255,255,.35)}
  .kia-send{width:44px;border:0;border-radius:12px;background:linear-gradient(180deg,#fff,#8b929b);cursor:pointer;display:grid;place-items:center}
  .kia-send svg{width:18px;height:18px;fill:#0a0b0d}
  .kia-send:disabled{opacity:.45;cursor:default}
  .kia-legal{font-size:10.5px;color:#6f6f78;text-align:center;padding:0 14px 10px}
  @media (max-width:560px){.kia-panel{right:0;bottom:0;width:100vw;height:100dvh;border-radius:0;padding-top:env(safe-area-inset-top,0px)}.kia-fab{padding:5px 16px 5px 5px}.kia-orb{width:46px;height:46px}.kia-orb img{width:38px}.kia-fab .t b{font-size:13px}}
  @media (prefers-reduced-motion:reduce){.kia-orb::after,.kia-panel,.kia-m,.kia-fab::before,.kia-orb img,.kia-fab .t b,.kia-tease{animation:none}}`;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var STAR = '<svg viewBox="0 0 24 24"><path d="M12 1l2.6 8.4L23 12l-8.4 2.6L12 23l-2.6-8.4L1 12l8.4-2.6Z"/></svg>';
  var WAICON = '<svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-3.9-4.7-4.1-.1-.2-1.1-1.5-1.1-2.9s.7-2.1 1-2.4c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.4.6-.4.4c-.1.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.7-.1l2 1c.3.1.5.2.5.3.1.2.1.7-.1 1.3Z"/></svg>';
  var SEND = '<svg viewBox="0 0 24 24"><path d="M3.4 20.4 21 12 3.4 3.6 3 10l12 2-12 2z"/></svg>';

  var fab = document.createElement("button");
  fab.className = "kia-fab"; fab.type = "button"; fab.setAttribute("aria-label", "Abrir el chat de Krypto IA");
  fab.innerHTML = '<span class="kia-orb"><img src="img/logo-ia.png" alt=""></span><span class="t"><b>KRYPTO IA</b><small><i></i>Pregúntame lo que sea</small></span>';
  var tease = document.createElement("div");
  tease.className = "kia-tease"; tease.hidden = true; tease.setAttribute("role", "status");
  tease.innerHTML = '<span>¿Dudas con tu talla o el drop? Pregúntame, te contesto al momento.</span><button type="button" aria-label="Cerrar aviso">×</button>';
  var panel = document.createElement("div");
  panel.className = "kia-panel"; panel.hidden = true; panel.setAttribute("role", "dialog"); panel.setAttribute("aria-label", "Chat de Krypto IA");
  panel.innerHTML =
    '<div class="kia-head"><img src="' + LOGO + '" alt=""><div><b>KRYPTO IA</b><span><i></i>En línea · te responde al momento</span></div><button class="kia-x" type="button" aria-label="Cerrar">×</button></div>' +
    '<div class="kia-log" aria-live="polite"></div>' +
    '<div class="kia-chips"></div>' +
    '<a class="kia-wa" target="_blank" rel="noopener">' + WAICON + '<span>Pedir por WhatsApp</span></a>' +
    '<form class="kia-form"><input type="text" maxlength="600" placeholder="Escribe tu pregunta…" aria-label="Tu mensaje" autocomplete="off"><button class="kia-send" type="submit" aria-label="Enviar">' + SEND + '</button></form>' +
    '<div class="kia-legal">Asistente con IA de Krypto. El equipo de Krypto confirma pedidos y pagos por WhatsApp.</div>';
  document.body.appendChild(fab); document.body.appendChild(tease); document.body.appendChild(panel);
  var teased = false; try { teased = sessionStorage.getItem("kia-tease") === "1"; } catch (e) {}
  if (!teased) setTimeout(function () { if (panel.hidden) tease.hidden = false; }, 4500);
  tease.addEventListener("click", function (e) { tease.hidden = true; try { sessionStorage.setItem("kia-tease", "1"); } catch (er) {} if (!e.target.closest("button")) open(); });

  var log = panel.querySelector(".kia-log"), chips = panel.querySelector(".kia-chips"), wa = panel.querySelector(".kia-wa");
  var form = panel.querySelector(".kia-form"), input = form.querySelector("input"), btn = form.querySelector(".kia-send");
  var sid; try { sid = localStorage.getItem("kia-sid"); if (!sid) { sid = Math.random().toString(36).slice(2, 14); localStorage.setItem("kia-sid", sid); } } catch (e) { sid = Math.random().toString(36).slice(2, 14); }
  var hist = []; try { hist = JSON.parse(sessionStorage.getItem("kia-hist") || "[]"); } catch (e) {}
  var resumen = "", busy = false;

  function save() { try { sessionStorage.setItem("kia-hist", JSON.stringify(hist.slice(-20))); } catch (e) {} }
  function setWA(hot) {
    var txt = "Hola Krypto, vengo del chat de la página." + (resumen ? " Me interesa: " + resumen + "." : " Quiero información de las playeras.");
    wa.href = "https://wa.me/" + WA + "?text=" + encodeURIComponent(txt);
    wa.classList.toggle("hot", !!hot);
    wa.querySelector("span").textContent = hot ? "Confirmar mi pedido por WhatsApp" : "Pedir por WhatsApp";
  }
  function add(role, text) {
    var d = document.createElement("div"); d.className = "kia-m " + (role === "user" ? "me" : "bot"); d.textContent = text;
    log.appendChild(d); log.scrollTop = log.scrollHeight; return d;
  }
  function renderChips() {
    chips.innerHTML = ""; if (hist.length > 2) return;
    CHIPS.forEach(function (c) { var b = document.createElement("button"); b.type = "button"; b.className = "kia-chip"; b.textContent = c; b.onclick = function () { send(c); }; chips.appendChild(b); });
  }
  function boot() {
    log.innerHTML = "";
    add("bot", "Hola, soy Krypto IA. ¿En qué te puedo ayudar?");
    hist.forEach(function (m) { add(m.role, m.content); });
    renderChips(); setWA(false);
  }
  function send(text) {
    text = (text || "").trim(); if (!text || busy) return;
    busy = true; btn.disabled = true; input.value = ""; chips.innerHTML = "";
    hist.push({ role: "user", content: text }); add("user", text);
    // Saludos: respuesta inmediata y natural, sin esperar a la IA
    if (/^\s*(hola+|holi+|buenas( tardes| noches| días| dias)?|buen(os)? d[ií]as?|qu[eé] (tal|onda)|hey|saludos)[\s!.¡,]*$/i.test(text)) {
      var g = ["Hola, qué tal. ¿En qué te puedo ayudar?", "Hola. ¿Qué andas buscando?", "Qué tal. Dime, ¿en qué te ayudo?"][Math.floor(Math.random() * 3)];
      setTimeout(function () { add("bot", g); hist.push({ role: "assistant", content: g }); save(); busy = false; btn.disabled = false; input.focus(); }, 450);
      return;
    }
    var t = add("bot", ""); t.innerHTML = '<span class="kia-dots"><i></i><i></i><i></i></span>';
    fetch(API, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ sid: sid, messages: hist.slice(-12) }) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var reply = (j && j.reply) || "Escríbenos por WhatsApp y te atendemos al momento.";
        t.textContent = reply; hist.push({ role: "assistant", content: reply }); save();
        if (j.resumen) resumen = j.resumen;
        setWA(["LISTO PARA COMPRAR", "VENTA CERRADA", "MAYOREO"].indexOf(j.estado) >= 0);
      })
      .catch(function () { t.textContent = "No me pude conectar. Escríbenos por WhatsApp y te atendemos al momento."; hist.pop(); setWA(true); })
      .then(function () { busy = false; btn.disabled = false; log.scrollTop = log.scrollHeight; input.focus(); });
  }
  function open() { panel.hidden = false; fab.hidden = true; tease.hidden = true; if (!log.children.length) boot(); setTimeout(function () { input.focus(); }, 50); }
  function close() { panel.hidden = true; fab.hidden = false; fab.focus(); }
  fab.addEventListener("click", open);
  panel.querySelector(".kia-x").addEventListener("click", close);
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && !panel.hidden) close(); });
  form.addEventListener("submit", function (e) { e.preventDefault(); send(input.value); });
  window.KryptoIA = { open: open };
  if (location.hash === "#chat") open();
})();
