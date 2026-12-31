/* Content tags on trivia and bingo categories: saved on the category as content:[ids]. Explicit is the category's Rating. */
(function(){
  const TAGS = [['explicit','Explicit','Strong language or graphic content'],['sexual','Sexual Content','Sexual references or discussions'],['profanity','Profanity','Strong or offensive language'],['drugs','Drugs','Drug-related content'],['alcohol','Alcohol','Alcohol-related content'],['violence','Violence','Violent or graphic subject matter'],['dark','Dark Themes','Death, abuse, murder or disturbing topics'],['adult','Adult Humor','Suggestive jokes and innuendo']];
  const hidden = new Set();
  const list = c => { const a = c && c.content ? Object.values(c.content) : []; return c && c.rating === 'explicit' && !a.includes('explicit') ? ['explicit', ...a] : a; };
  const chip = (t, on, attr) => `<label class="ct-chip" title="${t[2]}"><input type="checkbox" value="${t[0]}" ${attr || ''} ${on ? 'checked' : ''}><span>${t[1]}</span></label>`;
  const css = document.createElement('style');
  css.textContent = '.ct-wrap{display:flex;flex-wrap:wrap;gap:6px;width:100%}.ct-wrap label.ct-chip{display:inline-flex;flex:0 0 auto;width:auto;min-width:0;cursor:pointer;margin:0;padding:0;gap:0;text-transform:none;letter-spacing:0}.ct-wrap .ct-chip input{position:absolute;opacity:0!important;width:1px!important;height:1px!important;margin:0}.ct-chip span{border:1px solid rgba(201,168,76,.4);border-radius:99px;padding:5px 12px;font-size:12px;line-height:1.3;white-space:nowrap;color:inherit}.ct-chip input:checked+span{background:#c9a84c;border-color:#c9a84c;color:#000}.ct-chip input:focus-visible+span{outline:2px solid #c9a84c;outline-offset:2px}.ct-drop{width:100%}.ct-drop>summary{cursor:pointer;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#c9a84c;padding:4px 0}.ct-drop>.ct-wrap{padding:6px 0}';
  document.head.appendChild(css);
  window.CT = {
    hidden, list,
    boxes: sel => `<div class="ct-wrap">${TAGS.slice(1).map(t => chip(t, (sel || []).includes(t[0]))).join('')}</div>`,
    drop: (sel, title) => { const n = (sel || []).filter(x => x !== 'explicit').length; return `<details class="ct-drop"><summary>${title || 'Content'}${n ? ' (' + n + ')' : ''}</summary>${window.CT.boxes(sel)}</details>`; },
    read: el => { const a = [...el.querySelectorAll('.ct-chip input:checked')].map(i => i.value); return a.length ? a : null; },
    blocked: c => hidden.size > 0 && list(c).some(t => hidden.has(t)),
    bar: (el, onChange) => {
      el.innerHTML = `<details class="ct-drop"><summary>Hide Content</summary><div class="ct-wrap">${TAGS.map(t => chip(t, hidden.has(t[0]))).join('')}</div></details>`;
      el.addEventListener('change', e => { const i = e.target; if (!i.closest('.ct-chip')) return; e.stopPropagation(); i.checked ? hidden.add(i.value) : hidden.delete(i.value); el.querySelector('summary').textContent = 'Hide Content' + (hidden.size ? ' (' + hidden.size + ')' : ''); onChange(); });
    }
  };
})();
