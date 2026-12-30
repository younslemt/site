/* MYM: basic opt-in measurement, commercial website only. No form values or client records. */
(() => {
  'use strict';
  const ID = 'G-NVCZ7J5SD3';
  const KEY = 'mym.analytics.preference.v1';
  const TTL = 180 * 86400 * 1000;
  const production = /^(www\.)?masteryourmetrics\.be$/i.test(location.hostname);
  const path = location.pathname;
  const excluded = /^\/(?:espace-client(?:\/|$)|diagnostics\/|synthese\.html$|evaluation-aml\.html$|nl\/aml-evaluatie\.html$|(?:nl\/)?(?:contact|cookies)\.html$)/.test(path);
  const nl = document.documentElement.lang.toLowerCase().startsWith('nl');
  const copy = nl ? {
    heading: 'Uw privacykeuzes', text: 'Met uw toestemming gebruikt Master Your Metrics Google Analytics om websitebezoeken en klikken op contact-, demo- en videolinks en de bedrijfsfiche te meten. Geen advertentiecookies. U kunt uw keuze altijd wijzigen.',
    settings: 'Cookie-instellingen', accept: 'Statistieken toestaan', decline: 'Weigeren', detail: 'Details over cookies'
  } : {
    heading: 'Vos préférences de confidentialité', text: 'Avec votre accord, Master Your Metrics utilise Google Analytics pour mesurer les visites et les clics vers les contacts, démonstrations, vidéos et la fiche Google Business. Pas de cookies publicitaires. Vous pouvez modifier votre choix à tout moment.',
    settings: 'Préférences cookies', accept: 'Accepter les statistiques', decline: 'Refuser', detail: 'Détails sur les cookies'
  };
  let loaded = false;
  function preference() {
    try {
      const o = JSON.parse(localStorage.getItem(KEY) || 'null');
      return o && ['yes','no'].includes(o.value) && Number.isFinite(o.saved) && Date.now() >= o.saved && Date.now() - o.saved < TTL ? o.value : null;
    } catch { return null; }
  }
  function remember(value) {
    try { localStorage.setItem(KEY, JSON.stringify({value, saved: Date.now()})); } catch {}
  }
  function clearCookies() {
    for (const raw of document.cookie.split(';')) {
      const name = raw.split('=')[0].trim();
      if (!/^_ga(?:_|$)|^_gid$|^_gat(?:_|$)/.test(name)) continue;
      for (const domain of ['', '; domain=' + location.hostname, '; domain=.masteryourmetrics.be']) {
        document.cookie = name+'=; Max-Age=0; path=/; SameSite=Lax; Secure'+domain;
      }
    }
  }
  function safeReferrer() {
    try {
      const url = new URL(document.referrer);
      if (!/^https?:$/.test(url.protocol)) return '';
      return url.origin === location.origin ? url.origin+url.pathname : url.origin+'/';
    } catch { return ''; }
  }
  function begin() {
    if (loaded || !production || excluded || preference() !== 'yes') return;
    loaded = true;
    window['ga-disable-'+ID] = false;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag('consent','default',{analytics_storage:'denied',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('consent','update',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
    window.gtag('js', new Date());
    const page_location = location.origin+path, page_referrer = safeReferrer();
    window.gtag('config', ID, {send_page_view:false, allow_google_signals:false, allow_ad_personalization_signals:false, cookie_expires:15552000,cookie_update:false,page_location,page_referrer});
    window.gtag('event','page_view',{page_location,page_referrer,page_title:document.title});
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id='+ID;
    document.head.appendChild(tag);
  }
  function stop() {
    window['ga-disable-'+ID] = true;
    clearCookies();
    // Unload the previously granted tag and keep the refusal on next page load.
    if (loaded) location.reload();
  }
  function setup() {
    const panel = document.createElement('section');
    panel.className='mym-consent';
    panel.hidden=true;
    panel.setAttribute('aria-label',copy.heading);
    const text = document.createElement('div');
    const heading=document.createElement('strong'); heading.textContent=copy.heading;
    const para=document.createElement('p'); para.textContent=copy.text;
    const details=document.createElement('a'); details.href=nl?'/nl/cookies.html':'/cookies.html'; details.textContent=copy.detail;
    text.append(heading,para,details);
    const actions = document.createElement('div'); actions.className='mym-consent-actions';
    function choice(label,value){
      const button=document.createElement('button');button.type='button';button.textContent=label;
      button.addEventListener('click',()=>{remember(value);panel.hidden=true;settings.focus();if(value==='yes')begin();else stop();});
      return button;
    }
    const refuse=choice(copy.decline,'no'), accept=choice(copy.accept,'yes');
    actions.append(refuse,accept);panel.append(text,actions);document.body.appendChild(panel);
    const settings=document.createElement('button');settings.type='button';settings.className='mym-consent-settings';settings.textContent=copy.settings;
    settings.addEventListener('click',()=>{panel.hidden=false;refuse.focus();});
    const footer=document.querySelector('.compact-footer-links')||document.querySelector('footer');
    if(footer) footer.appendChild(settings); else {settings.classList.add('mym-consent-fallback');document.body.appendChild(settings);}
    // No repeated prompt on restricted diagnostic/result pages. Settings are still accessible.
    const value=preference();
    if(value==='yes')begin();
    else if(value===null && !excluded)panel.hidden=false;
    else if(value==='no' && production)clearCookies();
    document.addEventListener('click',event=>{
      if(!loaded||preference()!=='yes'||typeof window.gtag!=='function')return;
      const link=event.target.closest && event.target.closest('a[href]'); if(!link)return;
      let u;try{u=new URL(link.href,location.href);}catch{return;}
      let name='';
      if(u.origin===location.origin && /^\/(?:nl\/)?demo\.html$/.test(u.pathname))name='demo_click';
      else if(u.hostname==='calendar.app.google'&&u.pathname==='/4E79ZUbDgHx2AMGe6')name='booking_click';
      else if(u.origin===location.origin && /^\/(?:nl\/)?(?:contact|cookies)\.html$/.test(u.pathname))name='contact_click';
      else if(u.origin===location.origin && /^\/(?:evaluation-aml\.html|nl\/aml-evaluatie\.html|diagnostics\.html|nl\/diagnostiek\.html)$/.test(u.pathname))name='diagnostic_click';
      else if(u.protocol==='mailto:'&&u.pathname.toLowerCase()==='contact@masteryourmetrics.be')name='contact_email_click';
      else if(u.hostname==='www.youtube.com'&&(u.pathname==='/watch'||u.pathname.startsWith('/channel/')))name='youtube_click';
      else if(u.hostname==='maps.google.com'&&u.pathname==='/maps'&&u.searchParams.get('cid')==='2383708029462390261')name='google_business_click';
      if(name)window.gtag('event',name,{page_location:location.origin+path,language:nl?'nl':'fr'});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
