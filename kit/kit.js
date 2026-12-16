/* Mile High AI demo kit: tappable map pack picture + try-it assistant.
   Reads the business from the page. Scripted replies only. Nothing is sent or saved. */
(function(){
  var ai=document.getElementById('ai'); if(!ai) return;
  var box=ai.querySelector('.chat'), kicks=document.querySelectorAll('header .kick');
  var name=kicks.length?kicks[kicks.length-1].textContent.trim():document.title.split('|')[0].trim();
  var city=document.body.getAttribute('data-city')||'';
  var tel=document.querySelector('a[href^="tel:"]');
  var services=[].map.call(document.querySelectorAll('section ul li'),function(li){return li.textContent.trim();}).slice(0,4);
  var maps='https://www.google.com/maps/search/?api=1&query='+encodeURIComponent((name+' '+city).trim());
  function el(t,c,x){var e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e;}

  var css=el('style',null,
    '.mp{display:block;text-decoration:none;color:var(--text);background:var(--card);border:1px solid rgba(128,128,128,.35);border-radius:16px;overflow:hidden}'+
    '.mp svg{display:block;width:100%;height:auto}.mp .r{display:flex;justify-content:space-between;gap:10px;align-items:center;min-height:56px;padding:10px 16px;border-top:1px solid rgba(128,128,128,.35);font-weight:600}'+
    '.mp .r.you{box-shadow:inset 4px 0 0 var(--acc);font-weight:800}.mp .r span:last-child{opacity:.7;font-size:14px}'+
    '.chips{display:flex;flex-wrap:wrap;gap:8px}.chip{min-height:44px;padding:0 14px;border-radius:99px;border:1px solid var(--acc);background:transparent;color:var(--text);font:600 15px Inter,sans-serif;cursor:pointer}'+
    '.log{display:flex;flex-direction:column;gap:10px}.say{display:flex;gap:8px}.say input{flex:1;min-width:0}.say button{width:auto;min-height:52px}');
  document.head.appendChild(css);

  /* map pack picture */
  var sec=el('section');sec.id='map';
  sec.appendChild(el('h2',null,'Get found on the map'));
  sec.appendChild(el('p',null,'The map pack is the three local businesses Google shows first. This is where we work to get you.'));
  var a=el('a','mp');a.href=maps;a.target='_blank';a.rel='noopener';a.setAttribute('aria-label','Open '+name+' on Google Maps');
  a.style.marginTop='14px';
  a.innerHTML='<svg viewBox="0 0 390 170" aria-hidden="true"><rect width="390" height="170" fill="#e8eae3"/>'+
    '<path d="M0 45H390M0 120H390M80 0V170M220 0L260 170" stroke="#fff" stroke-width="13" fill="none"/>'+
    '<path d="M0 150L390 30" stroke="#f7d774" stroke-width="9"/><rect x="100" y="58" width="90" height="48" rx="8" fill="#cfe5c4"/>'+
    '<g fill="#8a8f98"><path d="M60 92c-14-18-12-32 0-32s14 14 0 32z"/><path d="M320 138c-14-18-12-32 0-32s14 14 0 32z"/></g>'+
    '<path d="M205 108c-30-38-25-68 0-68s30 30 0 68z" fill="#d93025"/><circle cx="205" cy="65" r="9" fill="#fff"/></svg>';
  [[name,'Your spot','r you'],['Nearby business','','r'],['Nearby business','','r']].forEach(function(x){
    var r=el('div',x[2]);r.appendChild(el('span',null,x[0]));r.appendChild(el('span',null,x[1]));a.appendChild(r);
  });
  sec.appendChild(a);
  var see=el('a','see','Tap to check Google Maps today ↗');see.href=maps;see.target='_blank';see.rel='noopener';sec.appendChild(see);
  sec.appendChild(el('p','small','Example layout, not your current ranking. Placement is never guaranteed.'));
  ai.parentNode.insertBefore(sec,ai.nextSibling);

  /* assistant */
  if(!box) return;
  var step, lead, log, chips;
  function msg(t,who){log.appendChild(el('p','msg '+who,t));}
  function options(list){chips.textContent='';list.forEach(function(o){var b=el('button','chip',o);b.type='button';b.onclick=function(){send(o);};chips.appendChild(b);});}
  function start(){
    step='need';lead={};log.textContent='';
    msg('Hi! This is the assistant for '+name+'. How can we help?','bot');
    options((services.length?services:['I need service']).concat(['How much is it?','Are you open?']));
  }
  function send(t){
    t=String(t).trim(); if(!t) return;
    if(t==='Start over'){start();return;}
    msg(t,'me');
    if(step==='need'){
      if(/how much|price|cost/i.test(t)) msg('The team will give you an exact price. What do you need done?','bot');
      else if(/open|hours/i.test(t)) msg('The team will confirm hours when they call. What do you need done?','bot');
      else{lead.need=t;step='name';msg('Got it. What is your name?','bot');options([]);}
    }else if(step==='name'){lead.name=t;step='when';msg('Thanks, '+t+'. When is a good time to call you back?','bot');options(['This morning','This afternoon','Tomorrow']);}
    else if(step==='when'){step='done';msg('Done. When this is live, the team gets your request right away.','bot');
      log.appendChild(el('p','small','Owner gets: '+lead.name+' · '+lead.need+' · call '+t.toLowerCase()));options(['Start over']);}
  }
  box.textContent='';
  box.appendChild(el('p','small','Try it · demo with scripted replies · nothing is sent'));
  log=el('div','log');log.setAttribute('aria-live','polite');chips=el('div','chips');box.appendChild(log);box.appendChild(chips);
  var f=el('div','say'),i=el('input'),b=el('button','btn','Send');i.placeholder='Type a message';i.setAttribute('aria-label','Message');b.type='button';
  function go(){send(i.value);i.value='';}
  b.onclick=go;i.onkeydown=function(e){if(e.key==='Enter')go();};
  f.appendChild(i);f.appendChild(b);box.appendChild(f);
  if(tel){var c=el('a','see','Or call '+name);c.href=tel.href;box.appendChild(c);}
  start();
})();
