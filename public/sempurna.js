/* sempurna.js: tombol jeda animasi dan judul tanpa hiasan bintang */
(function () {
  var tombol = document.createElement('button');
  tombol.type = 'button';
  tombol.className = 'tombol-jeda';

  function tulis() {
    var jeda = document.documentElement.classList.contains('jeda');
    tombol.textContent = jeda ? 'Jalankan animasi' : 'Jeda animasi';
    tombol.setAttribute('aria-pressed', String(jeda));
  }
  tombol.addEventListener('click', function () {
    document.documentElement.classList.toggle('jeda');
    tulis();
  });

  function rapikan() {
    document.querySelectorAll('#main h2').forEach(function (h) {
      var t = h.firstChild;
      if (t && t.nodeType === 3 && /^\s*☆/.test(t.nodeValue)) t.nodeValue = t.nodeValue.replace(/^\s*☆\s*/, '');
    });
    var bergerak = document.querySelector('.animate-marquee, .animate-alumni-marquee, .awan, .pantai');
    if (bergerak && !tombol.isConnected) document.body.appendChild(tombol);
    if (!bergerak && tombol.isConnected) tombol.remove();
  }

  function mulai() {
    tulis();
    rapikan();
    var raf = 0;
    new MutationObserver(function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; rapikan(); });
    }).observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', function () { requestAnimationFrame(mulai); });
  else requestAnimationFrame(mulai);
})();

/* kartu miring 3D mengikuti kursor */
(function () {
  if (!window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  var SASARAN = '#main article.card-brutal, #main div.grid > .card-brutal:not(.bg-mint), #main article.alumni-hover-gradient';
  var aktif = null;
  function lepas() {
    if (!aktif) return;
    aktif.style.removeProperty('--rx');
    aktif.style.removeProperty('--ry');
    aktif = null;
  }
  document.addEventListener('pointermove', function (e) {
    var kartu = e.target.closest && e.target.closest(SASARAN);
    // kartu di deretan berjalan tidak dimiringkan
    if (kartu && kartu.closest('.animate-alumni-marquee')) kartu = null;
    if (kartu !== aktif) lepas();
    if (!kartu) return;
    aktif = kartu;
    kartu.classList.add('tilt-3d');
    var r = kartu.getBoundingClientRect();
    var x = (e.clientX - r.left) / r.width - 0.5;
    var y = (e.clientY - r.top) / r.height - 0.5;
    kartu.style.setProperty('--rx', (-y * 9).toFixed(2) + 'deg');
    kartu.style.setProperty('--ry', (x * 9).toFixed(2) + 'deg');
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', lepas);
})();

/* langit beranda: awan bertekstur, matahari, gunung, dan cahaya pada ilustrasi */
(function () {
  var NS = 'http://www.w3.org/2000/svg';
  var sprite = null;

  function acak(benih) {
    return function () {
      benih = (benih * 16807) % 2147483647;
      return (benih - 1) / 2147483646;
    };
  }

  // gumpalan awan kumulus digambar sekali dengan noise, lalu hanya digeser
  function buatAwan(benih, W, H) {
    var r = acak(benih), N = 64, kisi = [], i;
    for (i = 0; i < N * N; i++) kisi.push(r());
    function halus(t) { return t * t * (3 - 2 * t); }
    function noise(x, y) {
      var xi = Math.floor(x), yi = Math.floor(y), u = halus(x - xi), v = halus(y - yi);
      function k(a, b) { return kisi[((b % N + N) % N) * N + ((a % N + N) % N)]; }
      var atas = k(xi, yi) + (k(xi + 1, yi) - k(xi, yi)) * u;
      var bawah = k(xi, yi + 1) + (k(xi + 1, yi + 1) - k(xi, yi + 1)) * u;
      return atas + (bawah - atas) * v;
    }
    function fbm(x, y) {
      var s = 0, a = 0.5, f = 1;
      for (var o = 0; o < 5; o++) { s += a * noise(x * f, y * f); f *= 2.1; a *= 0.52; }
      return s;
    }
    var bulat = [], n = 9;
    for (i = 0; i < n; i++) {
      var t = i / (n - 1), tinggi = Math.sin(Math.PI * (0.12 + t * 0.76));
      var jari = H * (0.13 + 0.17 * tinggi + r() * 0.07);
      bulat.push([W * (0.18 + t * 0.64) + (r() - 0.5) * 30, H * 0.68 - jari * 0.55 - r() * H * 0.08, jari]);
    }
    var padat = new Float32Array(W * H), x, y;
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var d = 0;
      for (i = 0; i < n; i++) {
        var dx = x - bulat[i][0], dy = y - bulat[i][1];
        var q = 1 - Math.sqrt(dx * dx + dy * dy) / (bulat[i][2] * 1.25);
        if (q > d) d = q;
      }
      if (d > 0) {
        d += (fbm(x / 34, y / 34) - 0.5) * 0.95;
        var dasar = H * 0.7 + (noise(x / 26, 3) - 0.5) * 14;
        if (y > dasar) d -= (y - dasar) / (H * 0.12);
        var tepi = Math.min(x, W - 1 - x, y, H - 1 - y) / 18;
        if (tepi < 1) d *= Math.max(0, tepi);
      }
      padat[y * W + x] = d;
    }
    var c = document.createElement('canvas'); c.width = W; c.height = H;
    var g = c.getContext('2d'), img = g.createImageData(W, H);
    for (y = 0; y < H; y++) for (x = 0; x < W; x++) {
      var j = y * W + x, a = Math.max(0, Math.min(1, (padat[j] - 0.04) / 0.46));
      if (!a) continue;
      // bagian yang tertutup gumpalan di atasnya menjadi teduh
      var atasNya = padat[Math.max(0, y - 22) * W + Math.min(W - 1, x + 10)];
      var teduh = Math.max(0, Math.min(1, atasNya * 1.1 + (y / H - 0.45) * 0.9));
      img.data[j * 4] = 255 - 62 * teduh;
      img.data[j * 4 + 1] = 255 - 42 * teduh;
      img.data[j * 4 + 2] = 255 - 18 * teduh;
      img.data[j * 4 + 3] = 245 * halus(a);
    }
    g.putImageData(img, 0, 0);
    return c.toDataURL('image/png');
  }

  // [sprite, atas %, lebar px, detik sekali lewat, posisi awal 0..1, kepekatan, buram px]
  var AWAN = [
    [2, 6, 170, 210, 0.12, 0.6, 1.2], [0, 30, 140, 240, 0.55, 0.5, 1.5], [3, 16, 150, 225, 0.83, 0.55, 1.4],
    [1, 2, 300, 130, 0.40, 0.85, 0.4], [2, 44, 260, 150, 0.02, 0.7, 0.6], [0, 22, 330, 120, 0.72, 0.8, 0.3],
    [3, 1, 500, 80, 0.20, 0.95, 0], [1, 40, 440, 90, 0.64, 0.75, 0],
    [2, 2, 360, 105, 0.78, 0.85, 0], [0, 1, 280, 140, 0.48, 0.75, 0.3]
  ];

  function lapisAwan(seksi) {
    if (!sprite) sprite = [11, 29, 47, 83].map(function (b) { return buatAwan(b, 440, 220); });
    var lapis = document.createElement('div');
    lapis.className = 'langit-lapis';
    lapis.setAttribute('aria-hidden', 'true');
    var surya = document.createElement('div');
    surya.className = 'matahari';
    lapis.appendChild(surya);
    var kecil = window.innerWidth < 640;
    var diam = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    AWAN.forEach(function (a) {
      var im = document.createElement('img');
      var lebar = Math.round(a[2] * (kecil ? 0.6 : 1));
      im.src = sprite[a[0]];
      im.alt = '';
      im.className = diam ? 'awan diam' : 'awan';
      im.style.cssText = 'top:' + a[1] + '%;width:' + lebar + 'px;opacity:' + a[5] +
        (a[6] ? ';filter:blur(' + a[6] + 'px)' : '') +
        ';--lama:' + a[3] + 's;--mulai:' + (-a[3] * a[4]).toFixed(1) + 's;--x:' + Math.round(a[4] * 100 - 10) + 'vw';
      lapis.appendChild(im);
    });
    seksi.insertBefore(lapis, seksi.firstChild);
  }

  function svg(nama, atribut, induk) {
    var e = document.createElementNS(NS, nama);
    for (var k in atribut) e.setAttribute(k, atribut[k]);
    if (induk) induk.appendChild(e);
    return e;
  }

  function warna() {
    if (document.getElementById('sg-warna')) return;
    var s = svg('svg', { id: 'sg-warna', width: 0, height: 0, 'aria-hidden': 'true', style: 'position:absolute' });
    var d = svg('defs', {}, s);
    function lurus(id, a, b, x2, y2) {
      var g = svg('linearGradient', { id: id, x1: x2 ? 1 : 0, y1: 0, x2: 0, y2: y2 }, d);
      svg('stop', { offset: 0, 'stop-color': a }, g);
      svg('stop', { offset: 1, 'stop-color': b }, g);
    }
    lurus('sg-rumput', '#92d65e', '#5ea83c', 0, 1);
    lurus('sg-genteng', '#ffa384', '#c8553a', 1, 1);
    lurus('sg-tembok', '#fffdf6', '#e3d6b8', 1, 0.6);
    lurus('sg-atap', '#3d6489', '#0d2238', 1, 1);
    lurus('sg-kaca', '#eaf7ff', '#5f9fd0', 1, 1);
    var daun = svg('radialGradient', { id: 'sg-daun', cx: '68%', cy: '30%', r: '75%' }, d);
    [['0', '#9ad66e'], ['0.5', '#4aa558'], ['1', '#27673a']].forEach(function (w) {
      svg('stop', { offset: w[0], 'stop-color': w[1] }, daun);
    });
    document.body.appendChild(s);
  }

  // bayangan jatuh di bawah pohon, rumah, dan gedung
  function bayangan(gambar) {
    var lebar = gambar.viewBox.baseVal.width;
    var benda = [];
    gambar.querySelectorAll('circle[fill="#439a55"]').forEach(function (c) {
      benda.push([+c.getAttribute('cx') - 6, +c.getAttribute('r')]);
    });
    gambar.querySelectorAll('rect[fill="#fdf9ef"]').forEach(function (k) {
      benda.push([+k.getAttribute('x') + k.getAttribute('width') / 2 - 10, k.getAttribute('width') * 0.68]);
    });
    var sebelum = gambar.querySelector(':scope > path');
    benda.forEach(function (b) {
      if (b[0] > lebar) return;
      gambar.insertBefore(svg('ellipse', { 'class': 'bayang', cx: b[0], cy: 157, rx: b[1], ry: 4 }), sebelum);
    });
  }

  function gunung(wadah) {
    var s = svg('svg', { 'class': 'gunung', viewBox: '0 0 1200 140', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    svg('path', { fill: '#8fb8dc', opacity: 0.75, d: 'M0 140V104C90 96 150 66 235 40L262 33l24 12 22-14C380 58 455 100 545 108c80 6 140-22 215-52l30-9 20 11 26-16c75 30 140 70 225 72 50 2 95-12 139-24v50Z' }, s);
    svg('path', { fill: '#6c9fb8', opacity: 0.8, d: 'M0 140v-22c70-22 140-26 230-6 80 18 150 16 240-6 90-21 170-6 250 12 90 20 180-2 260-20 85-18 160-4 220 8v34Z' }, s);
    svg('path', { fill: '#4f8f62', d: 'M0 140v-10c90-18 180-6 290 0 130 7 220-20 340-12 140 10 230 22 340 4 90-14 170-4 230 6v12Z' }, s);
    wadah.insertBefore(s, wadah.firstChild);
  }

  function pasang() {
    var gambar = document.querySelector('#main section svg[role="img"]');
    if (!gambar) return;
    var seksi = gambar.closest('section');
    if (seksi.querySelector(':scope > .langit-lapis')) return;
    seksi.classList.add('langit');
    seksi.classList.remove('bg-tex-dots');
    ukurKepala();
    warna();
    lapisAwan(seksi);
    seksi.querySelectorAll('svg[role="img"]').forEach(bayangan);
    var wadah = gambar.parentElement.parentElement;
    if (wadah !== seksi && !wadah.querySelector('.gunung')) gunung(wadah);
  }

  // tinggi header dipakai agar langit naik sampai puncak halaman
  function ukurKepala() {
    var k = document.querySelector('header');
    if (k) document.documentElement.style.setProperty('--kepala', k.offsetHeight + 'px');
  }
  window.addEventListener('resize', ukurKepala);

  window.sgLapisAwan = lapisAwan;

  requestAnimationFrame(function () {
    pasang();
    var raf = 0;
    new MutationObserver(function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; pasang(); });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();

/* tinggi header untuk langit, dan footer pantai */
(function () {
  // laut digambar di canvas: gelombang datang, pecah, menyapu pasir, lalu surut
  function laut(kanvas) {
    var g = kanvas.getContext('2d');
    var W = 0, H = 0, garis = 0, jangkau = 0, waktu = 2.6, lalu = null, terlihat = true, percik = [];
    var T = 7.5, basah = [], pola;
    var tenang = window.matchMedia('(prefers-reduced-motion: reduce)');

    // ubin buih: gelembung kecil berongga, di-cache sekali agar tidak dihitung ulang
    function ubin() {
      if (window.__sgUbinBuih) return window.__sgUbinBuih;
      var c = document.createElement('canvas'); c.width = 256; c.height = 128;
      var k = c.getContext('2d'), n = 7;
      function r() { n = (n * 16807) % 2147483647; return n / 2147483647; }
      for (var i = 0; i < 520; i++) {
        var x = r() * 256, y = r() * 128, j = 1 + Math.pow(r(), 3) * 7;
        [-256, 0, 256].forEach(function (gx) {
          [-128, 0, 128].forEach(function (gy) {
            k.beginPath(); k.arc(x + gx, y + gy, j, 0, 7);
            if (j < 2.4) { k.fillStyle = 'rgba(255,255,255,.95)'; k.fill(); }
            else { k.lineWidth = 1.4; k.strokeStyle = 'rgba(255,255,255,.85)'; k.stroke(); }
          });
        });
      }
      window.__sgUbinBuih = c;
      return c;
    }

    function ukur() {
      var r = kanvas.getBoundingClientRect(), d = Math.min(window.devicePixelRatio || 1, 1.5);
      if (!r.width) return;
      W = r.width; H = r.height;
      kanvas.width = Math.round(W * d); kanvas.height = Math.round(H * d);
      g.setTransform(d, 0, 0, d, 0, 0);
      var nav = W < 768 ? 74 : 0;
      garis = H - nav - 115;
      jangkau = Math.min(135, garis - 62);
      pola = g.createPattern(ubin(), 'repeat');
      basah = [];
      gambar(0);
    }

    function lembut(t) { return t <= 0 ? 0 : t >= 1 ? 1 : t * t * (3 - 2 * t); }
    function gerigi(x, t) {
      return Math.sin(x * 0.011 + t * 0.7) * 9 + Math.sin(x * 0.029 - t * 1.3) * 5 +
        Math.sin(x * 0.083 + t * 2.1) * 2.2 + Math.sin(x * 0.19 - t * 3) * 1.1;
    }
    // posisi tepi air pada satu titik x: naik cepat lalu melambat, surut pelan
    function sapuan(x, t) {
      var telat = Math.sin(x * 0.0042) * 0.05 + Math.sin(x * 0.0017 + 2) * 0.04;
      var siklus = Math.floor(t / T - telat), p = ((t / T - telat) % 1 + 1) % 1;
      var kuat = 0.78 + 0.22 * Math.sin(siklus * 2.4 + x * 0.003), h;
      if (p < 0.34) h = 0.04 * Math.sin(p / 0.34 * Math.PI);
      else if (p < 0.58) h = 1 - Math.pow(1 - (p - 0.34) / 0.24, 2.6);
      else h = 1 - lembut((p - 0.58) / 0.42);
      return { y: garis - h * jangkau * kuat + gerigi(x, t), p: p };
    }

    function jalur(titik, bawah) {
      g.beginPath(); g.moveTo(titik[0][0], titik[0][1]);
      for (var i = 1; i < titik.length; i++) g.lineTo(titik[i][0], titik[i][1]);
      if (bawah) {
        for (var j = bawah.length - 1; j >= 0; j--) g.lineTo(bawah[j][0], bawah[j][1]);
        g.closePath();
      }
    }

    function gambar(dt) {
      if (!W) return;
      var t = waktu, x, i, tepi = [], dasar = [], atasBasah = [];
      var p = ((t / T) % 1 + 1) % 1;
      g.clearRect(0, 0, W, H);
      for (x = -8, i = 0; x <= W + 8; x += 8, i++) {
        var s = sapuan(x, t);
        tepi.push([x, s.y]); dasar.push([x, H]);
        // pasir yang baru dilewati air tetap basah, lalu mengering
        if (basah[i] === undefined || s.y < basah[i]) basah[i] = s.y;
        else basah[i] = Math.min(s.y, basah[i] + dt * 9);
        atasBasah.push([x, basah[i]]);
      }

      jalur(atasBasah, tepi); g.fillStyle = 'rgba(128,88,38,.30)'; g.fill();
      jalur(atasBasah, tepi); g.fillStyle = 'rgba(150,200,220,.14)'; g.fill();

      // bayangan bibir air di atas pasir
      jalur(tepi.map(function (q) { return [q[0], q[1] - 6]; }));
      g.lineWidth = 7; g.strokeStyle = 'rgba(90,60,25,.20)'; g.stroke();

      // badan air: bening di tepi, makin dalam makin pekat
      var air = g.createLinearGradient(0, garis - jangkau, 0, H);
      var letak = jangkau / (H - garis + jangkau);
      air.addColorStop(0, 'rgba(176,228,214,.55)');
      air.addColorStop(letak * 0.85, 'rgba(105,205,200,.80)');
      air.addColorStop(Math.min(0.92, letak + 0.14), '#2aa0b8');
      air.addColorStop(1, '#0f5f8a');
      jalur(tepi, dasar); g.fillStyle = air; g.fill();

      g.save();
      jalur(tepi, dasar); g.clip();

      // riak di permukaan
      for (var k = 0; k < 6; k++) {
        var yr = garis + 14 + k * k * 5 + k * 9;
        g.beginPath();
        for (x = 0; x <= W; x += 12) {
          var yy = yr + Math.sin(x * 0.02 + t * (1.1 + k * 0.2) + k * 2) * 4 + Math.sin(x * 0.053 - t + k) * 2;
          if (x) g.lineTo(x, yy); else g.moveTo(x, yy);
        }
        g.setLineDash([30 + k * 7, 22 + k * 5]); g.lineDashOffset = -t * (10 + k * 3);
        g.lineWidth = 1.6; g.strokeStyle = 'rgba(220,248,255,' + (0.34 - k * 0.035) + ')'; g.stroke();
      }
      g.setLineDash([]);

      // gelombang yang datang: meninggi lalu pecah di garis pantai
      if (p < 0.40) {
        var maju = Math.pow(Math.min(1, p / 0.36), 1.6);
        var yg = H + 10 - (H + 10 - garis - 6) * maju;
        var tinggi = 10 + maju * 24, pudar = p < 0.34 ? 1 : 1 - (p - 0.34) / 0.06;
        var puncak = [], belakang = [], depan = [];
        for (x = -8; x <= W + 8; x += 8) {
          var yc = yg + gerigi(x * 1.4, t * 1.5) * 0.8;
          puncak.push([x, yc]); belakang.push([x, yc + tinggi]); depan.push([x, yc - tinggi * 0.8]);
        }
        g.globalAlpha = pudar * lembut(maju * 2.5);
        jalur(depan, puncak); g.fillStyle = 'rgba(8,75,105,.34)'; g.fill();
        jalur(puncak, belakang); g.fillStyle = 'rgba(150,235,222,.62)'; g.fill();
        jalur(puncak); g.lineCap = 'round'; g.lineWidth = 2 + maju * 8; g.strokeStyle = '#fff'; g.stroke();
        g.save(); g.translate(t * 14, t * -9);
        jalur(puncak.map(function (q) { return [q[0] - t * 14, q[1] + t * 9 - 2]; }));
        g.lineWidth = maju * 20; g.strokeStyle = pola; g.stroke(); g.restore();
        g.globalAlpha = 1;
      }

      // buih di bibir air: tebal saat menghantam, menipis saat surut
      var tebal = p < 0.34 ? 0.22 : p < 0.55 ? 1 : Math.max(0.16, 1 - (p - 0.55) / 0.36);
      [[58, 0.34], [30, 0.65], [13, 1]].forEach(function (lapis, n) {
        var bawah = tepi.map(function (q) {
          return [q[0], q[1] + lapis[0] * tebal * (1 + 0.45 * Math.sin(q[0] * 0.031 + t * 1.6 + n * 2))];
        });
        g.save();
        jalur(tepi, bawah); g.clip();
        g.globalAlpha = lapis[1] * (0.45 + 0.55 * tebal);
        g.translate((t * (6 + n * 5)) % 256, Math.sin(t * 1.4 + n) * 5 - (p * 60) % 128);
        g.fillStyle = pola; g.fillRect(-520, -260, W + 800, H + 520);
        g.restore();
      });
      // jaring buih yang tertinggal saat air surut
      if (p > 0.55) {
        g.save(); g.globalAlpha = 0.28 * (1 - (p - 0.55) / 0.45);
        g.translate(0, (p - 0.55) * 90); g.fillStyle = pola; g.fillRect(0, garis - jangkau * 0.5, W, jangkau * 0.7);
        g.restore();
      }
      g.restore();

      jalur(tepi); g.lineJoin = 'round';
      g.lineWidth = 3 + tebal * 5; g.strokeStyle = 'rgba(255,255,255,.95)'; g.stroke();

      // percikan saat gelombang menghantam
      if (dt && p > 0.32 && p < 0.42 && percik.length < 220) {
        for (i = 0; i < W / 90; i++) {
          x = Math.random() * W;
          percik.push({ x: x, y: sapuan(x, t).y + 6, vx: (Math.random() - 0.5) * 50, vy: -50 - Math.random() * 110, u: 1, r: 1 + Math.random() * 2.6 });
        }
      }
      g.fillStyle = '#fff';
      percik = percik.filter(function (q) {
        q.u -= dt * 1.5; q.vy += 260 * dt; q.x += q.vx * dt; q.y += q.vy * dt;
        if (q.u <= 0) return false;
        g.globalAlpha = q.u;
        g.beginPath(); g.arc(q.x, q.y, q.r, 0, 7); g.fill();
        return true;
      });
      g.globalAlpha = 1;
    }

    function jalan(kini) {
      if (!kanvas.isConnected) return;
      requestAnimationFrame(jalan);
      var dt = lalu === null ? 0 : Math.min(0.05, (kini - lalu) / 1000);
      lalu = kini;
      if (!terlihat || tenang.matches || document.documentElement.classList.contains('jeda')) return;
      waktu += dt;
      kanvas.dataset.t = waktu.toFixed(2);
      gambar(dt);
    }

    if (window.IntersectionObserver) {
      new IntersectionObserver(function (e) { terlihat = e[0].isIntersecting; }).observe(kanvas);
    }
    if (window.ResizeObserver) new ResizeObserver(ukur).observe(kanvas);
    ukur();
    requestAnimationFrame(jalan);
  }

  function bintang(gaya, warna, gelap, putar) {
    var titik = '';
    [0, 72, 144, 216, 288].forEach(function (s) {
      titik += '<g transform="rotate(' + s + ' 50 50)"><circle cx="50" cy="38" r="2.6" fill="#fff" opacity=".75"/>' +
        '<circle cx="50" cy="27" r="2" fill="#fff" opacity=".7"/><circle cx="50" cy="18" r="1.4" fill="#fff" opacity=".6"/></g>';
    });
    return '<svg class="bintang-laut" style="' + gaya + '" viewBox="0 0 100 100"><g transform="rotate(' + putar + ' 50 50)">' +
      '<path d="M50 8 Q57 30 62 36 Q68 40 92 39 Q76 52 69 60 Q70 70 77 87 Q58 76 50 71 Q42 76 23 87 Q30 70 31 60 Q24 52 8 39 Q32 40 38 36 Q43 30 50 8Z" ' +
      'fill="' + warna + '" stroke="' + gelap + '" stroke-width="5" stroke-linejoin="round"/>' + titik +
      '<circle cx="50" cy="52" r="4" fill="' + gelap + '" opacity=".6"/></g></svg>';
  }

  function kepiting(gaya) {
    var kiri = '<g class="kaki"><path d="M30 44 16 42 6 52M31 50 18 52 10 64M35 55 25 62 21 72" /></g>';
    var kanan = '<g class="kaki kanan"><path d="M70 44 84 42 94 52M69 50 82 52 90 64M65 55 75 62 79 72" /></g>';
    function capit(x, cermin) {
      return '<g transform="translate(' + x + ' 6) scale(' + cermin + ' 1)"><g class="capit">' +
        '<path d="M0 20C-12 16-14 2-4-2 2-4 7 0 8 5L-1 8 9 10C9 17 6 21 0 20Z" fill="#e8553d" stroke="#8f2414" stroke-width="2.5" stroke-linejoin="round"/></g></g>';
    }
    return '<svg class="kepiting" style="' + gaya + '" viewBox="0 0 100 78">' +
      '<g fill="none" stroke="#b9361f" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round">' + kiri + kanan +
      '<path d="M32 40 22 27M68 40 78 27"/></g>' + capit(20, 1) + capit(80, -1) +
      '<path d="M43 34 40 22M57 34 60 22" stroke="#8f2414" stroke-width="3"/>' +
      '<circle cx="40" cy="20" r="5" fill="#fff" stroke="#8f2414" stroke-width="2"/><circle cx="60" cy="20" r="5" fill="#fff" stroke="#8f2414" stroke-width="2"/>' +
      '<circle cx="41" cy="20" r="2.4" fill="#102a43"/><circle cx="59" cy="20" r="2.4" fill="#102a43"/>' +
      '<ellipse cx="50" cy="47" rx="24" ry="17" fill="#e8553d" stroke="#8f2414" stroke-width="2.5"/>' +
      '<ellipse cx="45" cy="40" rx="13" ry="6" fill="#ff9a7c" opacity=".7"/>' +
      '<path d="M44 53q6 4 12 0" fill="none" stroke="#8f2414" stroke-width="2.5" stroke-linecap="round"/></svg>';
  }

  function pasang() {
    var kepala = document.querySelector('header');
    if (kepala) document.documentElement.style.setProperty('--kepala', kepala.offsetHeight + 'px');
    var kaki = document.querySelector('footer');
    if (!kaki || kaki.querySelector('.pemandangan')) return;
    var p = document.createElement('div');
    p.className = 'pemandangan';
    p.setAttribute('aria-hidden', 'true');
    p.innerHTML = '<canvas></canvas>' +
      bintang('left:5%;top:14px;width:52px;height:52px', '#ff8c42', '#c4561a', -14) +
      bintang('left:58%;top:96px;width:34px;height:34px', '#f2617a', '#a82f4a', 22) +
      bintang('right:6%;top:26px;width:42px;height:42px', '#ffb13b', '#b86e0a', 8) +
      kepiting('left:14%;top:4px;width:66px;height:52px;--lama:11s;--separuh:9vw;--jauh:22vw') +
      kepiting('right:17%;top:20px;width:46px;height:36px;--lama:8s;--separuh:-6vw;--jauh:-13vw');
    kaki.classList.add('pantai');
    kaki.appendChild(p);
    laut(p.querySelector('canvas'));
  }

  requestAnimationFrame(function () {
    pasang();
    var raf = 0;
    new MutationObserver(function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; pasang(); });
    }).observe(document.body, { childList: true, subtree: true });
    window.addEventListener('resize', pasang);
  });
})();

/* halaman selain beranda: awan dan video pemandangan di kepala halaman */
(function () {
  var sc = document.currentScript || document.querySelector('script[src*="sempurna.js"]');
  var parts = ((sc && sc.src) || '').split('?');
  var asal = parts[0];
  var qs = parts[1] ? '?' + parts[1] : '';
  var folder = (asal ? asal.replace(/[^\/]*$/, '') : '/InformasiSELMAUBbyAlumni56/') + 'video/';
  var WARNA = {
    timeline: ['#ffcfae', '#ffe3c2'], kuota: ['#9fd0f6', '#cfe9fc'], ukt: ['#ffd978', '#ffe9a8'],
    alumni: ['#d9c8fb', '#f8d3e6'], snbp: ['#a9dff0', '#d4f1e6'], snbt: ['#a3c3f5', '#cfe0fb'], mandiri: ['#cdbbf5', '#e6dafd']
  };
  var penonton = window.IntersectionObserver && new IntersectionObserver(function (daftar) {
    daftar.forEach(function (d) { d.target.dataset.terlihat = d.isIntersecting ? '1' : ''; atur(d.target); });
  });

  function boleh() {
    var hemat = navigator.connection && navigator.connection.saveData;
    return !hemat && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function atur(v) {
    if (boleh() && v.dataset.terlihat && !document.documentElement.classList.contains('jeda')) {
      var janji = v.play();
      if (janji) janji.catch(function () {});
    } else v.pause();
  }

  function pasang() {
    var cocok = location.pathname.match(/(timeline|kuota|ukt|alumni|snbp|snbt|mandiri)(?:-[a-z0-9-]+)?(\/|\.html|\/index\.html)?$/);
    if (!cocok) return;
    var kepala = document.querySelector('header');
    if (kepala) document.documentElement.style.setProperty('--kepala', kepala.offsetHeight + 'px');
    var nama = cocok[1], seksi = document.querySelector('#main section');
    if (!seksi || seksi.dataset.video === nama) return;
    var lama = seksi.querySelector(':scope > .video-pita');
    if (lama) lama.remove();
    seksi.dataset.video = nama;
    seksi.classList.add('langit', 'hal-video');
    seksi.classList.remove('bg-tex-dots');
    seksi.style.setProperty('--pucuk', WARNA[nama][0]);
    seksi.style.setProperty('--ujung', WARNA[nama][1]);
    if (!seksi.querySelector(':scope > .langit-lapis') && window.sgLapisAwan) window.sgLapisAwan(seksi);

    var v = document.createElement('video');
    v.className = 'video-pita';
    v.muted = true; v.loop = true; v.playsInline = true;
    v.setAttribute('muted', ''); v.setAttribute('playsinline', ''); v.setAttribute('aria-hidden', 'true');
    v.tabIndex = -1;
    v.preload = boleh() ? 'auto' : 'none';
    v.poster = folder + nama + '.jpg' + qs;
    v.src = folder + nama + '.mp4' + qs;
    var lapis = seksi.querySelector(':scope > .langit-lapis');
    seksi.insertBefore(v, lapis ? lapis.nextSibling : seksi.firstChild);
    if (penonton) penonton.observe(v);
    else { v.dataset.terlihat = '1'; atur(v); }
  }

  new MutationObserver(function () {
    document.querySelectorAll('.video-pita').forEach(atur);
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  requestAnimationFrame(function () {
    pasang();
    var raf = 0;
    new MutationObserver(function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; pasang(); });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();

/* video diletakkan di dekat topiknya, diputar hanya saat ditekan */
(function () {
  var sc = document.currentScript || document.querySelector('script[src*="sempurna.js"]');
  var parts = ((sc && sc.src) || '').split('?');
  var asal = parts[0];
  var qs = parts[1] ? '?' + parts[1] : '';
  var folder = (asal ? asal.replace(/[^\/]*$/, '') : '/InformasiSELMAUBbyAlumni56/') + 'video/';
  function buat(nama, judul, isi) {
    var f = document.createElement('figure');
    f.className = 'tonton';
    f.dataset.video = nama;
    f.innerHTML = '<video controls muted playsinline preload="none" poster="' + folder + nama + '.jpg' + qs + '" src="' + folder + nama + '.mp4' + qs + '" aria-label="' + judul + ' (video tanpa suara)"></video>' +
      '<figcaption><b>' + judul + '</b>' + isi + '</figcaption>';
    return f;
  }
  function pasang() {
    // beranda: ringkasan jalur tepat di bawah bagian "Pilih Jalur Masukmu"
    var jalur = [].filter.call(document.querySelectorAll('#main h2'), function (h) { return /Pilih Jalur Masuk/i.test(h.textContent); })[0];
    if (jalur && !document.querySelector('.tonton[data-video="tiga-jalur"]')) {
      (jalur.closest('section') || jalur.parentElement).appendChild(
        buat('tiga-jalur', 'Tiga jalur dalam 18 detik', 'Tanpa suara. Jadwal 2027, cek ulang di SNPMB dan SELMA UB.'));
    }
  }
  requestAnimationFrame(function () {
    pasang();
    var raf = 0;
    new MutationObserver(function () {
      if (!raf) raf = requestAnimationFrame(function () { raf = 0; pasang(); });
    }).observe(document.body, { childList: true, subtree: true });
  });
})();
