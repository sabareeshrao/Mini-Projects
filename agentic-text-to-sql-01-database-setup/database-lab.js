(() => {
  'use strict';
  const data = window.SQL_LAB_DATA, ide = window.CODE_IDE;
  const $ = id => document.getElementById(id);
  const el = (tag, value, className) => {
    const node = document.createElement(tag);
    if (value != null) node.textContent = String(value);
    if (className) node.className = className;
    return node;
  };
  let table = 'employees', query = 'employees', format = 'table', shown = data.queries[query].result, source = 'Captured query · employees', sourceStep = data.queries[query].step;
  function selected(host, name) {
    [...$(host).children].forEach(b => b.setAttribute('aria-pressed', String(b.dataset.name === name)));
  }
  function show(open) {
    $('sqlLab').hidden = !open;
    $('sqlLabToggle').setAttribute('aria-pressed', String(open));
  }
  function renderSchema() {
    selected('labTables', table);
    const nodes = data.tables[table].schema.map(column => {
      const item = el('li', column.name);
      item.append(el('span', column.type + (column.pk ? ' · PK' : '') + (column.fk ? ' · FK → ' + column.fk : '') + (!column.pk && column.required ? ' · NOT NULL' : ''), 'lab-type'));
      return item;
    });
    $('labSchema').replaceChildren(...nodes);
  }
  function renderQuery() {
    selected('labQueries', query);
    const q = data.queries[query];
    // Keywords become separate lines for readability; SQL semantics are unchanged.
    $('labSQL').textContent = q.sql.replace(/ (FROM|JOIN|WHERE|GROUP BY|ORDER BY) /g, '\n$1 ');
    $('labParams').textContent = 'Bound parameters: ' + JSON.stringify(q.parameters);
  }
  function renderResult() {
    $('labStatus').textContent = source + ' · ' + shown.rows.length + (shown.rows.length === 1 ? ' row' : ' rows');
    $('labJson').setAttribute('aria-pressed', String(format === 'json'));
    $('labGrid').setAttribute('aria-pressed', String(format === 'table'));
    $('labReplay').disabled = sourceStep === null;
    const host = $('labResults');
    if (format === 'json') { host.replaceChildren(el('pre', JSON.stringify(shown, null, 2))); return; }
    const tableEl = el('table'), head = el('thead'), tr = el('tr');
    shown.columns.forEach(column => { const th = el('th', column); th.scope = 'col'; tr.append(th); });
    head.append(tr); tableEl.append(head);
    const tbody = el('tbody');
    shown.rows.forEach(row => { const r = el('tr'); row.forEach(cell => r.append(el('td', cell === null ? 'NULL' : cell))); tbody.append(r); });
    tableEl.append(tbody); host.replaceChildren(tableEl);
  }
  for (const name of Object.keys(data.tables)) {
    const btn = el('button', name + '  ·  ' + data.tables[name].rows.length + ' rows'); btn.type = 'button'; btn.dataset.name = name;
    btn.onclick = () => { table = name; renderSchema(); };
    $('labTables').append(btn);
  }
  for (const [name, q] of Object.entries(data.queries)) {
    const btn = el('button', q.title); btn.type = 'button'; btn.dataset.name = name;
    btn.onclick = () => { query = name; renderQuery(); };
    $('labQueries').append(btn);
  }
  $('labBrowse').onclick = () => {
    const { columns, rows } = data.tables[table]; shown = { columns, rows };
    source = 'Captured table · ' + table; sourceStep = null; renderResult();
  };
  $('labRun').onclick = () => { shown = data.queries[query].result; source = 'Captured query · ' + query; sourceStep = data.queries[query].step; renderResult(); };
  $('labJson').onclick = () => { format = 'json'; renderResult(); };
  $('labGrid').onclick = () => { format = 'table'; renderResult(); };
  $('labReplay').onclick = () => { if (sourceStep !== null) ide.setStep(sourceStep); };
  $('sqlLabToggle').onclick = () => show($('sqlLab').hidden);
  $('sqlLabClose').onclick = () => show(false);
  let last = -1;
  function onStep() {
    const step = ide.state.step;
    if (step === last) return;
    last = step;
    if (step === data.resultStep) show(true);
  }
  renderSchema(); renderQuery(); renderResult();
  onStep();
  new MutationObserver(onStep).observe($('topStep'), { childList: true });
})();
