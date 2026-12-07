class Component extends DCLogic {
  constructor(props) {
    super(props);
    var self = this;
    this.state = { menu: false, slide: 0, quoteIn: false, mos: 0, spray: 0 };
    this.row = null; this.quote = null;
    this.rowRef = function (el) { self.row = el; };
    this.quoteRef = function (el) { self.quote = el; };
    this.heroRef = function (el) { self.hero = el; };
    this.heroCardRef = function (el) { self.heroCard = el; };
    this.pileRef = function (el) { self.pile = el; };
    this.pileInnerRef = function (el) { self.pileInner = el; };
    this.flyRef = function (el) { self.fly = el; };
    this.discRef = function (el) { self.disc = el; };
    this.pinRef = function (el) { self.pin = el; };
    this.discTitleRef = function (el) { self.discTitle = el; };
    this.fotosRef = function (el) { self.fotos = el; };
    this.origemRef = function (el) { self.origem = el; };
    this.footRef = function (el) { self.foot = el; };
    this.ledRef = function (el) { self.led = el; };
    this.hlHover = function (e) {
      var el = e.currentTarget; if (!el) return;
      var P = [['#E9A23B', ''], ['#140C08', ''], ['#F3E4C3', '3px #D8352A'], ['#7A1E14', ''], ['#D8352A', '']];
      var c0 = el.getAttribute('data-c'); var k = ((c0 == null ? -1 : +c0) + 1) % P.length;
      el.setAttribute('data-c', k);
      el.style.color = P[k][0]; el.style.webkitTextStroke = P[k][1] || '0 transparent';
      el.classList.remove('pop'); void el.offsetWidth; el.classList.add('pop');
    };
    this.muroRef = function (el) { self.muro = el; };
    this.wallRef = function (el) { self.wall = el; };
    this.dripRef = function (el) { self.drip = el; };
    this.clearWall = function () { if (self._wallReset) self._wallReset(); };
    this.toggleMenu = function () { self.setState({ menu: !self.state.menu }); };
    this.closeMenu = function () { self.setState({ menu: false }); };
    this.rowFwd = function () { if (self.row) self.row.scrollBy({ left: 320, behavior: 'smooth' }); };
    this.rowBack = function () { if (self.row) self.row.scrollBy({ left: -320, behavior: 'smooth' }); };
    this.tilt = function (e) {
      var el = e.currentTarget, r = el.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
      el.style.transform = 'rotateY(' + (x * 18).toFixed(1) + 'deg) rotateX(' + (-y * 18).toFixed(1) + 'deg) scale(1.04)';
    };
    this.untilt = function (e) { e.currentTarget.style.transform = ''; };
    this.nextSlide = function () { self.setState({ slide: (self.state.slide + 1) % 5 }); };
  }
  componentDidMount() {
    var self = this;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    this._reduce = reduce;
    function cl(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
    function update() {
      self._sraf = null;
      var vh = window.innerHeight || 900, canvasMode = vh > 1500 || reduce;
      if (self.hero) { var rh = self.hero.getBoundingClientRect(); self.hero.style.setProperty('--h', canvasMode ? 0 : cl(-rh.top / rh.height).toFixed(3)); }
      if (self.disc && self.pin && self.row) {
        var travel = Math.max(0, self.row.scrollWidth - self.row.clientWidth);
        if (!canvasMode && travel > 0 && vh >= 680) {
          var want = (vh + travel) + 'px';
          if (self.disc.style.height !== want) self.disc.style.height = want;
          self.pin.style.position = 'sticky'; self.pin.style.height = vh + 'px'; self.pin.style.paddingTop = Math.max(70, vh * 0.1) + 'px'; self.pin.style.paddingBottom = '20px'; self.pin.style.display = 'flex'; self.pin.style.flexDirection = 'column'; self.pin.style.justifyContent = 'center';
          self.row.style.scrollSnapType = 'none'; self.row.style.paddingBottom = '30px'; self.row.style.overflowX = 'hidden';
          var rd = self.disc.getBoundingClientRect();
          var pd = cl(-rd.top / travel);
          self.row.scrollLeft = pd * travel;
          if (self.discTitle) self.discTitle.style.clipPath = 'inset(0 ' + ((1 - pd) * 100).toFixed(1) + '% 0 0)';
          var pe = cl((vh - rd.top) / (vh * 0.9));
          self.disc.style.clipPath = 'polygon(0 ' + (140 * (1 - pe) + 0).toFixed(0) + 'px, 100% 0, 100% 100%, 0 100%)';
        } else {
          self.disc.style.height = ''; self.pin.style.position = 'relative'; self.pin.style.height = ''; self.pin.style.display = ''; self.pin.style.paddingTop = ''; self.pin.style.paddingBottom = '';
          if (self.discTitle) self.discTitle.style.clipPath = 'inset(0 0 0 0)';
          self.row.style.paddingBottom = ''; self.row.style.overflowX = ''; self.row.style.scrollSnapType = '';
        }
      }
      if (self.quote) {
        var rq = self.quote.getBoundingClientRect();
        var pq = canvasMode ? 1 : cl((vh * 0.85 - rq.top) / (rq.height * 0.85));
        var solid = self.quote.querySelector('.p-solid');
        if (solid) solid.style.clipPath = 'inset(0 ' + ((1 - cl(pq * 1.6)) * 100).toFixed(1) + '% 0 0)';
        var tr = self.quote.querySelector('.p-train');
        if (tr) {
          var vw = self.quote.clientWidth || 1440, tw = 956, sc = Math.min(1, (vw - 90) / tw), far = (vw / sc + tw) / 2 + 60;
          var rail = tr.parentNode; rail.style.transform = 'scale(' + sc.toFixed(3) + ')'; rail.style.transformOrigin = '0 100%';
          var pt = canvasMode ? 0.5 : cl(1 - rail.getBoundingClientRect().bottom / vh);
          var a0 = 0.0, s0 = 0.22, s1 = 0.6, a1 = 0.88, tx = 0;
          if (pt < s0) { var u = cl((pt - a0) / (s0 - a0)); tx = far * (1 - u) * (1 - u); }
          else if (pt > s1) { var w2 = cl((pt - s1) / (a1 - s1)); tx = -far * w2 * w2; }
          tr.style.transform = 'translateX(' + tx.toFixed(1) + 'px)';
          tr.style.setProperty('--rot', (tx / 15 * 57.3).toFixed(1) + 'deg');
          var door = cl((pt - s0 - 0.02) / 0.06) * (1 - cl((pt - s1 + 0.07) / 0.06));
          tr.style.setProperty('--door', canvasMode ? '1' : door.toFixed(3));
          var mv = Math.abs(tx) > 1, wg = tr.querySelectorAll('.p-wagon');
          for (var q = 0; q < wg.length; q++) wg[q].classList.toggle('mv', mv);
        }
      }
      if (self.quote) {
        var dr = self.quote.querySelector('.p-doors');
        if (dr) {
          var qt = self.quote.getBoundingClientRect().top;
          if (canvasMode || qt < vh * 0.3) self._doorOpen = true;
          else if (qt > vh * 0.6) self._doorOpen = false;
          dr.style.setProperty('--o', self._doorOpen ? '1' : '0');
        }
      }
      if (self.pile) {
        var pr = self.pile.getBoundingClientRect();
        var ir = canvasMode ? 1 : cl((vh * 0.95 - pr.top) / (vh * 0.55));
        self.pile.style.clipPath = ir >= 1 ? '' : 'circle(' + (ir * 78).toFixed(1) + '% at 50% 50%)';
        var fl = self.fotos && self.fotos.querySelector('.p-flash');
        if (fl && !canvasMode) {
          if (ir >= 1 && !self._flashed) { self._flashed = true; fl.classList.remove('go'); void fl.offsetWidth; fl.classList.add('go'); }
          if (ir < 0.5) self._flashed = false;
        }
      }
      if (self.origem) {
        var h2 = self.origem.querySelector('h2'), ot = self.origem.getBoundingClientRect().top;
        if (h2 && !canvasMode) {
          if (!self._flapText) { self._flapText = h2.textContent; h2.setAttribute('aria-label', self._flapText); }
          if (ot < vh * 0.7 && !self._flapped && self._flap) { self._flapped = true; self._flap(h2); }
          if (ot > vh) { self._flapped = false; }
        }
      }
      if (self.muro) {
        var mb = self.muro.getBoundingClientRect().bottom;
        self.muro.style.setProperty('--dim', canvasMode ? '0' : cl((vh * 0.75 - mb) / (vh * 0.55)).toFixed(3));
      }
      if (self.foot) {
        var ftp = self.foot.getBoundingClientRect().top;
        if (canvasMode || ftp < vh * 0.55) self.foot.classList.add('lit');
        else if (ftp > vh * 0.95) self.foot.classList.remove('lit');
      }
      if (self.drip && self.muro) {
        var mt = self.muro.getBoundingClientRect().top;
        var dp = canvasMode ? 1 : cl((vh * 0.9 - mt) / (vh * 0.6));
        var dw = self.drip.clientWidth || 1440, dx = dw * dp;
        var cr = self.drip.querySelector('.m-core'), ms = self.drip.querySelector('.m-mist'), cn = self.drip.querySelector('.m-can');
        if (cr) cr.setAttribute('width', Math.max(0, dx - 4).toFixed(1));
        if (ms) ms.setAttribute('width', Math.max(0, dx + 10).toFixed(1));
        if (cn) { cn.style.transform = 'translate(' + (dx - 10).toFixed(1) + 'px, ' + (Math.sin(dp * 18) * 6).toFixed(1) + 'px)'; cn.style.opacity = dp >= 1 || dp <= 0 ? '0' : '1'; cn.style.transition = 'opacity .3s'; }
      }
      if (self.fotos) {
        var rf = self.fotos.getBoundingClientRect();
        self.fotos.style.setProperty('--f', canvasMode ? 0.5 : cl((vh - rf.top) / (vh + rf.height)).toFixed(3));
        self.fotos.style.setProperty('--w', canvasMode ? 0 : cl(1 - (vh - rf.top) / (vh * 0.75)).toFixed(3));
      }
      if (self.origem) {
        var ro = self.origem.getBoundingClientRect();
        var po = canvasMode ? 1 : cl((vh - ro.top) / (vh * 0.95));
        var ms = self.origem.querySelectorAll('.p-mos');
        for (var m = 0; m < ms.length; m++) ms[m].style.clipPath = 'inset(' + ((1 - cl(po * 1.7 - m * 0.12)) * 100).toFixed(1) + '% 0 0 0)';
      }
      if (self.fly && self.heroCard && self.row) {
        var target = self.row.querySelector('.p-card');
        var hr = self.heroCard.getBoundingClientRect();
        var on = !canvasMode && target && hr.width > 0 && window.innerWidth > 1100;
        if (on) {
          var tr = target.getBoundingClientRect();
          var sy = window.scrollY || document.documentElement.scrollTop || 0;
          if (self._flyD == null || sy < 2) self._flyD = Math.max(200, tr.top + sy - vh * 0.22);
          var t = cl(sy / self._flyD);
          var e = t * t * (3 - 2 * t);
          if (t <= 0.001) {
            self.fly.style.display = 'none'; self.heroCard.style.opacity = ''; target.style.visibility = '';
          } else if (t >= 0.999) {
            self.fly.style.display = 'none'; self.heroCard.style.opacity = '0'; target.style.visibility = '';
          } else {
            var lx = hr.left + (tr.left - hr.left) * e, ly = hr.top + (tr.top - hr.top) * e;
            var w = hr.width + (tr.width - hr.width) * e, h = hr.height + (tr.height - hr.height) * e;
            var arc = Math.sin(t * Math.PI);
            self.fly.style.display = 'block';
            self.fly.style.width = w + 'px'; self.fly.style.height = h + 'px';
            self.fly.style.transform = 'translate(' + (lx - arc * 140).toFixed(1) + 'px,' + ly.toFixed(1) + 'px) rotate(' + (-4 * (1 - e) - arc * 14).toFixed(2) + 'deg)';
            self.heroCard.style.opacity = '0'; target.style.visibility = 'hidden';
          }
        } else {
          self.fly.style.display = 'none'; self.heroCard.style.opacity = '';
          if (target) target.style.visibility = '';
        }
      }
      if (self.foot) {
        var rt = self.foot.getBoundingClientRect();
        self.foot.style.setProperty('--ft', canvasMode ? 1 : cl((vh - rt.top) / (vh * 0.9)).toFixed(3));
      }
    }
    this._update = function () { if (!self._sraf) self._sraf = requestAnimationFrame(update); };
    window.addEventListener('scroll', this._update, { passive: true });
    window.addEventListener('resize', this._update);
    update();
    this._t1 = setTimeout(update, 600); this._t2 = setTimeout(update, 2500);
    if (!reduce) this._auto = setInterval(function () { if (!self._pileHot) self.setState({ slide: (self.state.slide + 1) % 5 }); }, 4500);
    // letreiro de estação: as letras giram até parar no texto certo
    this._flap = function (h2) {
      var txt = self._flapText, L = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ', t0 = performance.now();
      cancelAnimationFrame(self._flapRaf);
      (function step(now) {
        var out = '', done = true;
        for (var i = 0; i < txt.length; i++) {
          var c = txt[i];
          if (c === ' ' || now - t0 > 250 + i * 45) out += c;
          else { out += L[(Math.random() * 26) | 0]; done = false; }
        }
        h2.textContent = out;
        if (!done) self._flapRaf = requestAnimationFrame(step);
      })(t0);
    };
    // muro: spray de tinta que segue o mouse; dentro do estêncil a tinta pega forte
    self._sprayColor = '#D8352A';
    var W = { cv: null, ctx: null, mask: null, mw: 0, mh: 0, dpr: 1, last: null, drips: [] };
    function wSetup() {
      var wall = self.wall; if (!wall) return false;
      var cv = wall.querySelector('canvas'); if (!cv) return false;
      var r = wall.getBoundingClientRect(); if (r.width < 10) return false;
      W.dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = Math.round(r.width * W.dpr); cv.height = Math.round(r.height * W.dpr);
      W.cv = cv; W.ctx = cv.getContext('2d'); W.ctx.setTransform(W.dpr, 0, 0, W.dpr, 0, 0);
      var m = document.createElement('canvas'); m.width = Math.round(r.width); m.height = Math.round(r.height);
      var mc = m.getContext('2d'), gs = wall.querySelectorAll('.m-stxt');
      mc.textAlign = 'center'; mc.textBaseline = 'middle';
      for (var gi = 0; gi < gs.length; gi++) {
        var gr = gs[gi].getBoundingClientRect(), fs = parseFloat(getComputedStyle(gs[gi]).fontSize) || 200;
        mc.font = '900 ' + fs + "px 'Barlow Condensed', 'Arial Narrow', sans-serif";
        mc.fillText(gs[gi].textContent, gr.left - r.left + gr.width / 2, gr.top - r.top + gr.height / 2 + fs * 0.04);
      }
      W.mask = mc.getImageData(0, 0, m.width, m.height).data; W.mw = m.width; W.mh = m.height; W.drips = [];
      return true;
    }
    function inMask(x, y) { x = x | 0; y = y | 0; if (x < 0 || y < 0 || x >= W.mw || y >= W.mh) return false; return W.mask[(y * W.mw + x) * 4 + 3] > 100; }
    function spray(x, y) {
      var c = W.ctx, col = self._sprayColor || '#D8352A';
      c.fillStyle = col;
      for (var i = 0; i < 70; i++) {
        var a = Math.random() * Math.PI * 2, d = Math.pow(Math.random(), 1.6) * 34, px = x + Math.cos(a) * d, py = y + Math.sin(a) * d;
        var on = inMask(px, py);
        c.globalAlpha = on ? 0.55 : (d < 12 ? 0.09 : 0.04);
        var sz = on ? 1.6 + Math.random() * 2.2 : 0.8 + Math.random() * 1.4;
        c.fillRect(px, py, sz, sz);
      }
      c.globalAlpha = 1;
      if (inMask(x, y) && Math.random() < 0.025) W.drips.push({ x: x + (Math.random() - 0.5) * 10, y: y + 6, len: 0, max: 30 + Math.random() * 80, col: col, w: 2 + Math.random() * 2 });
    }
    function wMove(e) {
      if (!W.ctx && !wSetup()) return;
      var r = self.wall.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      if (W.last) {
        var dx = x - W.last[0], dy = y - W.last[1], n = Math.min(12, Math.ceil(Math.sqrt(dx * dx + dy * dy) / 10));
        for (var i = 1; i <= n; i++) spray(W.last[0] + dx * i / n, W.last[1] + dy * i / n);
      } else spray(x, y);
      W.last = [x, y];
      var gg = self.wall.querySelectorAll('.m-guide'); for (var q = 0; q < gg.length; q++) gg[q].style.opacity = '0.5';
    }
    function wLeave() { W.last = null; }
    function wTick() {
      self._wRaf = requestAnimationFrame(wTick);
      if (!W.ctx || !W.drips.length) return;
      var c = W.ctx;
      for (var i = W.drips.length - 1; i >= 0; i--) {
        var d = W.drips[i], step = 0.6 + (1 - d.len / d.max) * 1.4;
        c.fillStyle = d.col; c.globalAlpha = 0.8;
        c.fillRect(d.x - d.w / 2, d.y + d.len, d.w, step + 0.5);
        d.len += step;
        if (d.len >= d.max) { c.beginPath(); c.arc(d.x, d.y + d.len, d.w * 0.9, 0, Math.PI * 2); c.fill(); W.drips.splice(i, 1); }
      }
      c.globalAlpha = 1;
    }
    this._wRaf = requestAnimationFrame(wTick);
    self._wallReset = function () {
      if (!W.ctx) return;
      var cv = W.cv; cv.style.transition = 'opacity .5s'; cv.style.opacity = '0';
      setTimeout(function () { W.ctx.clearRect(0, 0, cv.width, cv.height); W.drips = []; cv.style.opacity = '1'; var gg = self.wall ? self.wall.querySelectorAll('.m-guide') : []; for (var q = 0; q < gg.length; q++) gg[q].style.opacity = ''; }, 520);
    };
    function wResize() { if (W.ctx) { W.ctx = null; wSetup(); } }
    window.addEventListener('resize', wResize);
    this._wSetup = setInterval(function () {
      if (!self.wall) return;
      clearInterval(self._wSetup);
      self.wall.addEventListener('pointermove', wMove);
      self.wall.addEventListener('pointerdown', wMove);
      self.wall.addEventListener('pointerleave', wLeave);
      self._wOff = function () { self.wall.removeEventListener('pointermove', wMove); self.wall.removeEventListener('pointerdown', wMove); self.wall.removeEventListener('pointerleave', wLeave); window.removeEventListener('resize', wResize); };
    }, 100);
    // painel de LED do rodapé: o mouse acende os pontos por onde passa
    function ledMove(e) {
      if (!self.led) return; var r = self.led.getBoundingClientRect();
      var inside = e.clientY > r.top - 60 && e.clientY < r.bottom + 60;
      self.led.classList.toggle('hot', inside);
      if (inside) { self.led.style.setProperty('--fx', (e.clientX - r.left).toFixed(0) + 'px'); self.led.style.setProperty('--fy', (e.clientY - r.top).toFixed(0) + 'px'); }
    }
    function ledLeave() { if (self.led) self.led.classList.remove('hot'); }
    this._ledSetup = setInterval(function () {
      if (!self.foot) return;
      clearInterval(self._ledSetup);
      self.foot.addEventListener('pointermove', ledMove); self.foot.addEventListener('pointerleave', ledLeave);
      self._ledOff = function () { self.foot.removeEventListener('pointermove', ledMove); self.foot.removeEventListener('pointerleave', ledLeave); };
    }, 100);
    // pilha de fotos: inclina com o mouse, clique troca a foto
    function pMove(e) {
      if (!self.pile || !self.pileInner || reduce) return;
      var r = self.pile.getBoundingClientRect();
      var mx = (e.clientX - r.left) / r.width - 0.5, my = (e.clientY - r.top) / r.height - 0.5;
      self.pileInner.style.transform = 'rotateY(' + (mx * 8).toFixed(2) + 'deg) rotateX(' + (-my * 6).toFixed(2) + 'deg)';
    }
    function pEnter() { self._pileHot = true; }
    function pLeave() { self._pileHot = false; if (self.pileInner) self.pileInner.style.transform = ''; }
    this._pileSetup = setInterval(function () {
      if (!self.pile) return;
      clearInterval(self._pileSetup);
      self.pile.addEventListener('pointermove', pMove);
      self.pile.addEventListener('pointerenter', pEnter);
      self.pile.addEventListener('pointerleave', pLeave);
      self._pileOff = function () {
        self.pile.removeEventListener('pointermove', pMove);
        self.pile.removeEventListener('pointerenter', pEnter); self.pile.removeEventListener('pointerleave', pLeave);
      };
    }, 100);
  }
  componentWillUnmount() {
    window.removeEventListener('scroll', this._update); window.removeEventListener('resize', this._update);
    if (this._sraf) cancelAnimationFrame(this._sraf);
    clearTimeout(this._t1); clearTimeout(this._t2); clearInterval(this._auto); clearInterval(this._pileSetup); if (this._pileOff) this._pileOff(); cancelAnimationFrame(this._flapRaf); clearInterval(this._ledSetup); if (this._ledOff) this._ledOff(); cancelAnimationFrame(this._wRaf); clearInterval(this._wSetup); if (this._wOff) this._wOff(); clearTimeout(this._mosT);
  }
  renderVals() {
    var self = this, st = this.state;
    var I = {
      pb: 'assets/preto-e-branco.jpg', piano: 'assets/piano.jpg', escada: 'assets/escada.jpg',
      cortina: 'assets/estudio.jpg', arvore: 'assets/arvore.jpg', onibus: 'assets/onibus.jpg',
      estudio: 'assets/retrato-camiseta.jpg', palco: 'assets/palco.jpg', degraus: 'assets/degraus.jpg',
      jaqueta: 'assets/jaqueta.jpg', oculos: 'assets/oculos.jpg', loiro: 'assets/platinado.jpg',
      porta: 'assets/porta.jpg', regata: 'assets/regata.jpg', show: 'assets/ao-vivo.jpg',
      pecado: 'assets/capa-pecado-capital.jpg', zodiaco: 'assets/capa-zodiaco.jpg'
    };
    var streaks = [];
    for (var i = 0; i < 18; i++) streaks.push('--a: ' + (i * 20 + 7) + 'deg; animation-delay: ' + ((i * 0.13) % 1.1).toFixed(2) + 's');
    var albums = [
      { year: '2018', title: 'Pecado Capital', stat: '2018 · Primeiro álbum', img: I.pecado, pos: '50% 50%', alt: 'Capa do álbum Pecado Capital', offset: 60 },
      { year: '2019', title: 'O Iluminado', stat: '2019 · 11 faixas, 11 filmes', img: 'assets/capa-o-iluminado.jpg', pos: '42% 50%', alt: 'Capa do álbum O Iluminado: Xamã espiando por uma porta rachada', offset: 0 },
      { year: '2020', title: 'Zodíaco', stat: '2020 · 12 faixas, 12 signos', img: I.zodiaco, pos: '50% 50%', alt: 'Capa do álbum Zodíaco', offset: 90 },
      { year: '2023', title: 'O Último Romântico Online', stat: '2023 · [faixas]', img: 'assets/capa-ultimo-romantico.jpg', pos: '50% 50%', alt: 'Capa do álbum O Último Romântico Online: um fliperama vermelho com um coração na tela', offset: 45 },
      { year: '2025', title: 'Fragmentado', stat: '2025 · 25 faixas', img: I.escada, pos: '50% 25%', alt: 'Xamã sentado nos degraus de uma banca', offset: 20 },
      { year: '', title: 'Ao vivo', stat: '[Próxima turnê]', img: I.show, pos: '50% 30%', alt: 'Xamã agachado no palco cantando sob luz azul', offset: 70 }
    ];
    var wagons = [
      { img: I.onibus, pos: '50% 30%', alt: 'Xamã num ônibus com saquinhos de bala' },
      { img: I.jaqueta, pos: '50% 20%', alt: 'Xamã de jaqueta de couro e colar de dente' },
      { img: I.loiro, pos: '50% 25%', alt: 'Xamã de cabelo platinado sentado numa poltrona' }
    ];
    var slideData = [
      { img: I.porta, pos: '50% 20%', title: 'Atrás da porta', text: 'Camisa listrada e a placa de área restrita ao fundo.', alt: 'Xamã de camisa listrada diante de uma porta com placa de aviso' },
      { img: I.oculos, pos: '50% 20%', title: 'De óculos escuros', text: 'Jaqueta cinza, óculos pretos e um cabideiro ao fundo.', alt: 'Xamã de óculos escuros e jaqueta cinza num camarim' },
      { img: I.piano, pos: '50% 20%', title: 'Em cena', text: 'Terno claro, cortina vermelha e um piano: o lado cinema do artista.', alt: 'Xamã de terno claro ao lado de um piano' },
      { img: I.estudio, pos: '50% 15%', title: 'Em estúdio', text: 'Retrato simples, de camiseta preta, olhando de frente.', alt: 'Xamã de camiseta preta em estúdio' },
      { img: I.cortina, pos: '50% 15%', title: 'Na cortina', text: 'Retrato diante de uma cortina.', alt: 'Xamã diante de uma cortina' },
    ];
    var cur = st.slide;
    var slides = slideData.map(function (s, k) {
      var d = (k - cur + 5) % 5;
      var pos = [
        'left: 24%; top: 0; width: 36%; height: 100%; z-index: 3; opacity: 1; transform: rotate(-3deg)',
        'left: 58%; top: 40px; width: 28%; height: 86%; z-index: 2; opacity: .9; transform: rotate(4deg)',
        'left: 80%; top: 90px; width: 20%; height: 70%; z-index: 1; opacity: .5; transform: rotate(7deg)',
        'left: -6%; top: 90px; width: 20%; height: 70%; z-index: 1; opacity: 0; pointer-events: none; transform: rotate(-8deg) translateX(-60px)',
        'left: 6%; top: 60px; width: 22%; height: 78%; z-index: 1; opacity: .45; transform: rotate(-6deg)'
      ][d];
      return { img: s.img, pos: s.pos, alt: s.alt, front: d === 0 ? 'true' : 'false', pick: function () { self.setState({ slide: d === 0 ? (k + 1) % 5 : k }); }, style: 'position: absolute; margin: 0; padding: 10px; background: #F3EBDD; box-shadow: 0 24px 50px rgba(0,0,0,.6); user-select: none; ' + pos };
    });
    var dots = slideData.map(function (s, k) {
      var on = k === cur;
      return { label: 'Foto ' + (k + 1) + ': ' + s.title, current: on ? 'true' : 'false', go: function () { self.setState({ slide: k }); },
        style: 'width: 8px; height: ' + (on ? 28 : 8) + 'px; padding: 0; border: 0; border-radius: 4px; cursor: pointer; transition: height .3s; background: ' + (on ? '#F3E4C3' : 'rgba(243,228,195,.35)') };
    });
    var mosaic = [
      { img: I.degraus, pos: '50% 25%', alt: 'Xamã sentado em degraus gastos' },
      { img: I.regata, pos: '50% 25%', alt: 'Xamã de regata branca com morros ao fundo' },
      { img: I.arvore, pos: '45% 20%', alt: 'Xamã ao ar livre' },
      { img: I.pb, pos: '50% 20%', alt: 'Xamã olhando de lado' }
    ].map(function (m, k) {
      var on = k === (st.mos || 0);
      return { img: m.img, pos: m.pos, label: m.alt + (on ? ' (em destaque)' : ', mostrar em destaque'),
        cls: on ? 'p-mos on' : 'p-mos', pressed: on ? 'true' : 'false',
        pick: function () { self.setState({ mos: k }); },
        hover: function () {
          clearTimeout(self._mosT);
          var wait = Math.max(90, 450 - (Date.now() - (self._mosAt || 0)));
          self._mosT = setTimeout(function () { if (self.state.mos !== k) { self._mosAt = Date.now(); self.setState({ mos: k }); } }, wait);
        },
        unhover: function () { clearTimeout(self._mosT); },
        filter: on ? 'none' : 'grayscale(1) contrast(1.1)',
        style: 'flex: ' + (on ? 3 : 1) + ' 1 0; min-width: 0; padding: 0; border: 0; border-radius: 8px; overflow: hidden; background: #2B1A10; cursor: ' + (on ? 'default' : 'pointer') };
    });
    var strip = [];
    var canList = [['#D8352A', 'Vermelho'], ['#140C08', 'Preto'], ['#F3E4C3', 'Creme'], ['#E9A23B', 'Dourado']];
    var cans = canList.map(function (c, k) { return { color: c[0], label: 'Lata ' + c[1], on: (st.spray || 0) === k ? 'true' : 'false', pick: function () { self._sprayColor = c[0]; self.setState({ spray: k }); } }; });
    return {
      streaks: streaks,
      menuOpen: st.menu, toggleMenu: this.toggleMenu, closeMenu: this.closeMenu,
      rowRef: this.rowRef, rowFwd: this.rowFwd, rowBack: this.rowBack,
      tilt: this.tilt, untilt: this.untilt,
      years: ['2018', '2019', '2020', '2025', 'Hoje'],
      albums: albums,
      quoteRef: this.quoteRef, heroRef: this.heroRef, heroCardRef: this.heroCardRef, pileRef: this.pileRef, pileInnerRef: this.pileInnerRef, flyRef: this.flyRef, discRef: this.discRef, pinRef: this.pinRef, discTitleRef: this.discTitleRef, fotosRef: this.fotosRef, origemRef: this.origemRef, footRef: this.footRef, ledRef: this.ledRef, hlHover: this.hlHover, muroRef: this.muroRef, dripRef: this.dripRef, wallRef: this.wallRef, clearWall: this.clearWall, cans: cans,
      wagons: wagons,
      slides: slides, dots: dots, slide: slideData[cur], nextSlide: this.nextSlide,
      mosaic: mosaic, strip: strip
    };
  }
}

mountPage(Component, document.getElementById('pagina'), document.getElementById('app'));
