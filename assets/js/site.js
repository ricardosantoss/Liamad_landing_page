/* LIAMAD: monta a página a partir dos arquivos em /content.
   Os textos e as fotos são editados pelo Pages CMS (app.pagescms.org). */
(function () {
  'use strict';

  const esc = s => String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const md = s => (window.marked ? window.marked.parse(s || '') : '<p>' + esc(s) + '</p>');
  const $ = id => document.getElementById(id);

  // Enquadramento das fotos: escolhido no CMS, aplicado aqui.
  const POSICAO = { 'Topo': '50% 22%', 'Centro': '50% 50%', 'Base': '50% 80%' };

  const carregar = nome => fetch('/content/' + nome + '.json', { cache: 'no-cache' })
    .then(r => { if (!r.ok) throw new Error(nome); return r.json(); });

  Promise.all(['site', 'areas', 'projetos', 'reconhecimentos', 'equipe', 'apoio'].map(carregar))
    .then(([site, areas, projetos, premios, equipe, apoio]) => {
      montarSite(site);
      montarAreas(areas || []);
      montarProjetos(projetos || []);
      montarReconhecimentos(premios || []);
      montarEquipe(equipe || []);
      montarApoio(apoio || []);
    })
    .catch(() => {
      $('grade').innerHTML = '<p class="aviso">Não foi possível carregar o conteúdo. Abra o site por um servidor (por exemplo, <code>python3 -m http.server</code>), e não direto pelo arquivo.</p>';
    });

  function montarSite(s) {
    if (!s) return;
    if (s.titulo) $('site-titulo').textContent = s.titulo;
    if (s.apresentacao) $('site-apresentacao').textContent = s.apresentacao;
    if (s.destaque) { $('site-destaque').textContent = s.destaque; $('site-destaque').hidden = false; }
    const wa = (s.whatsapp || '').replace(/\D/g, '');
    const waTexto = wa.length >= 12 ? '(' + wa.slice(2, 4) + ') ' + wa.slice(4, wa.length - 4) + '-' + wa.slice(-4) : wa;
    if (s.email) $('bt-email').href = 'mailto:' + s.email + '?subject=Contato%20com%20o%20LIAMAD';
    if (wa) { $('bt-whats').href = 'https://wa.me/' + wa; } else { $('bt-whats').remove(); }
    const linhas = [
      ['Coordenação', esc(s.coordenacao)],
      ['E-mail', s.email ? '<a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a>' : ''],
      ['WhatsApp', wa ? '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">' + esc(waTexto) + '</a>' : ''],
      ['Telefone', esc(s.telefone)],
      ['Endereço', esc(s.endereco).replace(/\n/g, '<br>')]
    ].filter(l => l[1]);
    $('dados-contato').innerHTML = linhas.map(l => '<dt>' + l[0] + '</dt><dd>' + l[1] + '</dd>').join('');
    let rod = '<h4>Contato</h4>';
    if (s.email) rod += '<a href="mailto:' + esc(s.email) + '">' + esc(s.email) + '</a>';
    if (wa) rod += '<a href="https://wa.me/' + wa + '" target="_blank" rel="noopener">WhatsApp ' + esc(waTexto) + '</a>';
    if (s.telefone) rod += '<span>' + esc(s.telefone) + '</span>';
    $('rodape-contato').innerHTML = rod;
  }

  function montarAreas(areas) {
    $('areas').innerHTML = areas.map(a =>
      '<article class="area"><div><h3>' + esc(a.titulo) + '</h3></div><div class="desc">' +
      (a.descricao ? '<p>' + esc(a.descricao) + '</p>' : '') +
      ((a.aplicacoes || []).length ? '<ul>' + a.aplicacoes.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul>' : '') +
      '</div></article>').join('');
  }

  function montarProjetos(P) {
    const grade = $('grade');
    const ordem = ['Saúde', 'Agronegócio', 'Educação', 'Software', 'Matemática'];
    const usados = [...new Set(P.flatMap(p => p.filtro || []))]
      .sort((a, b) => (ordem.indexOf(a) + 1 || 99) - (ordem.indexOf(b) + 1 || 99));
    $('filtros').innerHTML = '<button type="button" data-f="" aria-pressed="true">Todos</button>' +
      usados.map(f => '<button type="button" data-f="' + esc(f) + '" aria-pressed="false">' + esc(f) + '</button>').join('');

    P.forEach((p, i) => {
      const a = document.createElement('article');
      a.className = 'card';
      a.dataset.filtro = (p.filtro || []).join('|');
      a.dataset.busca = [p.titulo, p.resumo, p.parceiro, p.setor, p.detalhes].join(' ').toLowerCase();
      a.innerHTML =
        '<div class="topo-card"><small>' + esc(p.tipo_parceiro) + '</small><strong>' + esc(p.parceiro) + '</strong></div>' +
        '<div class="corpo"><div class="setor">' + esc(p.setor) + '</div><h3>' + esc(p.titulo) + '</h3><p>' + esc(p.resumo) + '</p></div>' +
        '<div class="pe"><small>' + esc(p.situacao) + '</small><button type="button" data-i="' + i + '">Saiba mais</button></div>';
      grade.append(a);
    });

    let filtro = '';
    function aplicar() {
      const q = $('busca').value.trim().toLowerCase();
      let n = 0;
      grade.querySelectorAll('.card').forEach(c => {
        const ok = (!filtro || c.dataset.filtro.split('|').includes(filtro)) && (!q || c.dataset.busca.includes(q));
        c.hidden = !ok; if (ok) n++;
      });
      $('contagem').textContent = n === 0 ? 'Nenhum projeto encontrado. Tente outro termo ou o filtro "Todos".' : (n === 1 ? '1 projeto' : n + ' projetos');
    }
    $('filtros').addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      filtro = b.dataset.f;
      $('filtros').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
      aplicar();
    });
    $('busca').addEventListener('input', aplicar);
    aplicar();

    const dlg = $('dlg');
    grade.addEventListener('click', e => {
      const b = e.target.closest('button[data-i]'); if (!b) return;
      const p = P[+b.dataset.i];
      $('dlg-titulo').textContent = p.titulo;
      $('dlg-meta').textContent = [p.tipo_parceiro && p.parceiro ? p.tipo_parceiro + ': ' + p.parceiro + '.' : '', p.situacao ? p.situacao + '.' : ''].join(' ').trim();
      $('dlg-corpo').innerHTML = md(p.detalhes);
      dlg.showModal(); $('dlg-corpo').scrollTop = 0;
    });
    $('dlg-fechar').onclick = () => dlg.close();
    dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
  }

  function montarReconhecimentos(R) {
    const tr = $('trilho');
    tr.innerHTML = R.map((r, k) =>
      '<article class="slide" aria-roledescription="slide" aria-label="' + (k + 1) + ' de ' + R.length + '">' +
      '<div class="s-txt"><div class="s-ano">' + esc(r.ano) + '</div><h3>' + esc(r.titulo) + '</h3>' +
      (r.evento ? '<p class="s-ev">' + esc(r.evento) + '</p>' : '') +
      (r.descricao ? '<p class="s-desc">' + esc(r.descricao) + '</p>' : '') +
      (r.premiados ? '<p class="s-quem">' + esc(r.premiados) + '</p>' : '') + '</div>' +
      '<div class="s-vis">' + (r.foto ? '<div class="fundo" style="background-image:url(\'' + esc(r.foto) + '\')"></div><img src="' + esc(r.foto) + '" alt="' + esc(r.descricao_foto || r.titulo) + '">' : '') + '</div>' +
      '</article>').join('');

    const sl = [...tr.children], pts = $('pontos'), car = $('carrossel');
    if (sl.length < 2) { $('ant').remove(); $('prox').remove(); }
    let i = 0, timer = null;
    const reduz = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    sl.forEach((_, k) => {
      const b = document.createElement('button'); b.type = 'button';
      b.setAttribute('aria-label', 'Reconhecimento ' + (k + 1));
      b.onclick = () => { ir(k); reiniciar(); }; pts.append(b);
    });
    function ir(k) {
      i = (k + sl.length) % sl.length;
      tr.style.transform = 'translateX(-' + (i * 100) + '%)';
      [...pts.children].forEach((b, j) => b.setAttribute('aria-selected', j === i));
      sl.forEach((s, j) => { s.setAttribute('aria-hidden', j !== i); s.inert = j !== i; });
    }
    function iniciar() { if (!reduz && !timer && sl.length > 1) timer = setInterval(() => ir(i + 1), 7000); }
    function parar() { clearInterval(timer); timer = null; }
    function reiniciar() { parar(); iniciar(); }
    if ($('ant')) $('ant').onclick = () => { ir(i - 1); reiniciar(); };
    if ($('prox')) $('prox').onclick = () => { ir(i + 1); reiniciar(); };
    car.addEventListener('mouseenter', parar); car.addEventListener('mouseleave', iniciar);
    car.addEventListener('focusin', parar); car.addEventListener('focusout', iniciar);
    let x0 = null;
    car.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
    car.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) { ir(i + (dx < 0 ? 1 : -1)); reiniciar(); }
      x0 = null;
    });
    if (sl.length) ir(0);
    iniciar();
  }

  function montarEquipe(E) {
    const doutores = E.filter(e => /^Dout/.test(e.titulacao || '')).length;
    const outros = E.length - doutores;
    $('equipe-resumo').textContent = doutores && outros
      ? doutores + ' professores doutores e ' + outros + (outros === 1 ? ' estudante de iniciação científica.' : ' estudantes de iniciação científica.')
      : '';
    $('lista-equipe').innerHTML = E.map(e =>
      '<article class="pessoa"><div class="foto">' +
      (e.foto ? '<img src="' + esc(e.foto) + '" alt="' + esc(e.nome) + '" loading="lazy" style="object-position:' + (POSICAO[e.enquadramento] || POSICAO.Topo) + '">' : 'Foto em breve') +
      '</div><h3>' + esc(e.nome) + '</h3>' +
      (e.titulacao ? '<div class="tit">' + esc(e.titulacao) + '</div>' : '') +
      (e.descricao ? '<p>' + esc(e.descricao) + '</p>' : '') +
      (e.lattes ? '<a href="' + esc(e.lattes) + '" target="_blank" rel="noopener">Currículo Lattes</a>' : '') +
      '</article>').join('');
  }

  function montarApoio(A) {
    $('lista-apoio').innerHTML = A.map((a, k) =>
      '<img src="' + esc(a.logo) + '" alt="' + esc(a.nome) + '" loading="lazy">').join('');
  }

  const ab = $('abrir'), nv = $('nav');
  ab.onclick = () => { const a = nv.classList.toggle('aberto'); ab.setAttribute('aria-expanded', a); };
  nv.querySelectorAll('a').forEach(x => x.addEventListener('click', () => { nv.classList.remove('aberto'); ab.setAttribute('aria-expanded', 'false'); }));
})();
