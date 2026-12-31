(() => {
  'use strict';
  // Clear the address to disable the opt-in prompt and all statistics traffic.
  const endpoint = 'https://golden-gaze-stats.golden-gaze.workers.dev/v1/events';
  if (!endpoint || location.origin !== 'https://qq-kevin.github.io' ||
      !/^https:\/\/[a-z0-9.-]+\/v1\/events$/.test(endpoint)) return;
  const el = id => document.getElementById(id);
  const consentKey = 'gg.stats.1:' + endpoint;
  const closed = navigator.globalPrivacyControl || navigator.doNotTrack === '1';
  const read = () => {
    try {return localStorage.getItem(consentKey)} catch {return 'off'}
  };
  const channels = ['nga','bilibili','douyin','qq','wechat','github','share'];
  const params = new URLSearchParams(location.search);
  const tagged = params.get('utm_source') || params.get('src');
  const channel = channels.includes(tagged) ? tagged : tagged ? 'other' :
    location.hash.startsWith('#case-') ? 'share' : 'direct';
  const answered = new Set();
  const sending = new Set();
  let id = null;
  function record(metric) {
    if (!id || read() !== id || closed) return;
    const controller = new AbortController();
    sending.add(controller);
    fetch(endpoint, {
      method:'POST', credentials:'omit', referrerPolicy:'no-referrer', cache:'no-store',
      redirect:'error', keepalive:true, signal:controller.signal,
      headers:{'Content-Type':'text/plain;charset=UTF-8'},
      body:JSON.stringify({source:'web',id,channel,items:[[metric,1,0]]})
    }).catch(()=>{}).finally(()=>sending.delete(controller));
  }
  function sync() {
    const saved = read();
    const active = !closed && /^[a-f0-9]{32}$/.test(saved || '') ? saved : null;
    el('stats-state').textContent = closed ? '当前浏览器要求不追踪，本站统计已关闭。' :
      active ? '当前已开启，随时可以关闭。' : '当前未开启。';
    el('stats-info').querySelector('[data-consent=yes]').disabled = Boolean(closed);
    el('stats-notice').hidden = !!saved || !!closed;
    if (id === active) return;
    for (const controller of sending) controller.abort();
    id = active;
    answered.clear();
    if (id) record('visit');
  }
  el('stats-options').hidden = false;
  el('stats-options').onclick = el('stats-detail').onclick = () => {
    sync();
    el('stats-info').showModal();
  };
  document.querySelectorAll('[data-consent]').forEach(button => {
    button.onclick = () => {
      const yes = button.dataset.consent === 'yes' && !closed;
      try {
        const value = yes ? id || crypto.randomUUID().replaceAll('-','') : 'off';
        localStorage.setItem(consentKey,value);
      } catch {
        for (const controller of sending) controller.abort();
        id = null;
        el('stats-state').textContent = '浏览器无法保存偏好，本页暂停统计。请检查浏览器存储设置。';
        el('stats-notice').hidden = true;
        return;
      }
      sync();
      el('stats-info').close();
    };
  });
  addEventListener('storage',e=>{if (!e.key || e.key===consentKey) sync()});
  addEventListener('pageshow',sync);
  sync();
  document.addEventListener('click', event => {
    if (!id || !event.isTrusted) return;
    const target = event.target.closest('a,button');
    if (!target) return;
    if (target.closest('#answers')) {
      const topic = document.querySelector('[data-case][aria-pressed=true]').dataset.case;
      // The existing statistics service only accepts the original five topics.
      if (['thorns','death','guard','replay','practice'].includes(topic) && !answered.has(topic)) {answered.add(topic);record('case_'+topic)}
    } else if (target.id==='online' || (target.id==='portable' && target.dataset.online==='true')) record('exe');
    else if (target.id==='portable' || target.id==='zip') record('zip');
    else if (target.id==='msi') record('msi');
    else if (target.dataset.copy==='download') record('download_link');
    else if (['challenge','share'].includes(target.dataset.copy)) record('share');
    else if (target.dataset.dialog==='support') record('support');
    else if (target.pathname?.endsWith('/issues')) record('feedback');
    else if (target.pathname?.endsWith('/releases/latest')) record('download_page');
  },true);
})();
