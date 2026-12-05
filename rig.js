// The character rig shared by every page of the game: cutting one image into jointed parts and moving them.
(function () {
  // Show one piece of an image through a polygon, pivoting at a joint (from the skill's starter).
  function cut(el, poly, pivot, q, imgW, imgH) {
    var xs = poly.map(function (p) { return p[0]; }), ys = poly.map(function (p) { return p[1]; });
    var x0 = Math.min.apply(null, xs), y0 = Math.min.apply(null, ys), x1 = Math.max.apply(null, xs), y1 = Math.max.apply(null, ys);
    el.style.left = x0 * q + 'px'; el.style.top = y0 * q + 'px'; el.style.width = (x1 - x0) * q + 'px'; el.style.height = (y1 - y0) * q + 'px';
    el.style.backgroundSize = imgW * q + 'px ' + imgH * q + 'px'; el.style.backgroundPosition = -x0 * q + 'px ' + -y0 * q + 'px';
    el.style.clipPath = 'polygon(' + poly.map(function (p) { return (p[0] - x0) * q + 'px ' + (p[1] - y0) * q + 'px'; }).join(',') + ')';
    if (pivot) el.style.transformOrigin = (pivot[0] - x0) * q + 'px ' + (pivot[1] - y0) * q + 'px';
    return [x0, y0];
  }

  // ---------- character definitions (all numbers are pixels of the keyed image) ----------
  function arc(cx, cy, r, a0, a1) { var o = [], a; for (a = a0; a <= a1; a += 30) o.push([cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]); return o; }
  function mirror(poly, w) { return poly.map(function (p) { return [w - p[0], p[1]]; }); }
  var bobThighL = [[104,790],[246,790],[246,850]].concat(arc(155,1105,50,0,180)),
      bobShinL = arc(155,1105,50,180,360).concat([[180,1404],[82,1404]]),
      bobFootL = [[15,1386],[190,1386],[190,1482],[15,1482]];
  var CHARS = {
    bob: {
      img: 'bob.webp', w: 490, h: 1482, feet: [247, 1466], hip: 800,
      parts: [
        ['footL',  bobFootL, null], ['footR', mirror(bobFootL, 490), null],
        ['shinL',  bobShinL, [155,1105]], ['shinR', mirror(bobShinL, 490), [335,1105]],
        ['thighL', bobThighL, [176,825]], ['thighR', mirror(bobThighL, 490), [314,825]],
        ['hips',  [[105,770],[385,770],[385,852],[105,852]], null, 1],
        ['armL',  [[0,330],[135,330],[125,505],[118,516],[104,538],[96,582],[88,648],[78,714],[70,780],[73,802],[85,824],[96,850],[96,945],[0,945]], [120,480], 1],
        ['armR',  [[490,330],[355,330],[366,505],[369,516],[383,538],[390,582],[399,648],[410,714],[419,780],[417,802],[405,824],[394,850],[394,945],[490,945]], [370,480], 1],
        ['torso', [[119,345],[150,332],[195,316],[206,296],[212,262],[278,262],[284,296],[297,316],[340,332],[371,345],[371,650],[386,665],[386,740],[379,775],[372,800],[118,800],[111,775],[105,740],[105,665],[119,650]], [245,800], 1],
        ['head',  [[140,0],[420,0],[420,210],[330,270],[290,288],[270,306],[225,306],[204,288],[165,270],[140,210]], [245,300], 1]
      ],
      legs: [ { s: 'L', out: -1, hip: [176,825], knee: [155,1105], ankle: [131,1400] },
              { s: 'R', out: 1,  hip: [314,825], knee: [335,1105], ankle: [359,1400] } ],
      eyes: [[219.5,169.5,20,22],[265,169,20,22]],
      badge: [150, 421, 64, 32]
    },
    eva: {
      img: 'eva.webp', w: 464, h: 1462, feet: [236, 1448], hip: 800,
      parts: [
        ['footL',  [[40,1378],[212,1378],[212,1462],[40,1462]], null], ['footR', [[255,1378],[435,1378],[435,1462],[255,1462]], null],
        ['shinL',  arc(165,1100,47,180,360).concat([[204,1392],[112,1392]]), [165,1100]],
        ['shinR',  arc(300,1100,47,180,360).concat([[356,1392],[262,1392]]), [300,1100]],
        ['thighL', [[108,790],[236,790],[236,822]].concat(arc(165,1100,47,0,180)), [172,815]],
        ['thighR', [[238,790],[362,790]].concat(arc(300,1100,47,0,180)).concat([[238,822]]), [295,815]],
        ['hips',  [[105,765],[365,765],[365,830],[105,830]], null, 1],
        ['armL',  [[0,330],[142,330],[131,505],[118,516],[111,538],[100,582],[88,626],[77,670],[66,714],[62,736],[68,758],[78,780],[81,802],[88,824],[88,900],[0,900]], [127,480], 1],
        ['armR',  [[464,330],[332,330],[343,505],[346,516],[352,538],[363,582],[374,626],[386,670],[397,714],[401,736],[397,758],[387,780],[385,802],[379,824],[379,900],[464,900]], [347,480], 1],
        ['torso', [[128,345],[160,332],[190,316],[201,292],[206,260],[264,260],[267,292],[282,316],[310,332],[346,345],[346,505],[342,520],[342,640],[364,660],[370,714],[366,745],[356,765],[356,800],[110,800],[110,765],[100,745],[98,714],[103,660],[124,640],[124,520],[128,505]], [234,800], 1],
        ['head',  [[110,0],[440,0],[440,230],[400,275],[320,290],[290,290],[284,262],[270,280],[250,292],[222,292],[203,280],[190,262],[178,292],[138,292],[120,240],[110,200]], [234,298], 1]
      ],
      legs: [ { s: 'L', out: -1, hip: [172,815], knee: [165,1100], ankle: [158,1385] },
              { s: 'R', out: 1,  hip: [295,815], knee: [300,1100], ankle: [310,1385] } ],
      eyes: [],
      blink: { img: 'eva_blink.webp', rect: [205,158,96,40] },
      badge: [148, 441, 62, 30]
    }
  };

  function makeChar(def, x, y, size, parent) {
    var q = 0.5, root = document.createElement('div'), body = document.createElement('div'), rig = document.createElement('div'), upper = document.createElement('div'), sh = document.createElement('div'), el = {}, org = {};
    root.className = 'char'; root.style.left = x + 'px'; root.style.top = y + 'px';
    sh.className = 'shadow'; body.className = 'body'; rig.className = 'rig'; upper.className = 'rig';
    rig.style.left = -def.feet[0] * q + 'px'; rig.style.top = -def.feet[1] * q + 'px';
    def.parts.forEach(function (p) {
      var e = document.createElement('div'); e.className = 'part'; e.style.backgroundImage = 'url(' + def.img + ')';
      org[p[0]] = cut(e, p[1], p[2], q, def.w, def.h); el[p[0]] = e; (p[3] ? upper : rig).appendChild(e);
    });
    rig.appendChild(upper);
    upper.style.transformOrigin = (def.legs[0].hip[0] + def.legs[1].hip[0]) / 2 * q + 'px ' + def.legs[0].hip[1] * q + 'px';
    var lids = def.eyes.map(function (e) {
      var l = document.createElement('div'); l.className = 'lid';
      l.style.left = (e[0] - e[2] / 2 - org.head[0]) * q + 'px'; l.style.top = (e[1] - e[3] / 2 - org.head[1]) * q + 'px';
      l.style.width = e[2] * q + 'px'; l.style.height = e[3] * q + 'px'; el.head.appendChild(l); return l;
    });
    if (def.blink) {
      var bl = document.createElement('div'), r = def.blink.rect; bl.className = 'blinkpatch';
      bl.style.left = (r[0] - org.head[0]) * q + 'px'; bl.style.top = (r[1] - org.head[1]) * q + 'px'; bl.style.width = r[2] * q + 'px'; bl.style.height = r[3] * q + 'px';
      bl.style.background = 'url(' + def.blink.img + ') ' + -r[0] * q + 'px ' + -r[1] * q + 'px / ' + def.w * q + 'px ' + def.h * q + 'px no-repeat';
      el.head.appendChild(bl); lids.push(bl);
    }
    if (def.badge) {
      var b = document.createElement('div'); b.className = 'badgeLogo';
      b.style.left = (def.badge[0] - org.torso[0]) * q + 'px'; b.style.top = (def.badge[1] - org.torso[1]) * q + 'px';
      b.style.width = def.badge[2] * q + 'px'; b.style.height = def.badge[3] * q + 'px'; el.torso.appendChild(b);
    }
    body.appendChild(rig); root.appendChild(sh); root.appendChild(body); parent.appendChild(root);
    var k = size / (def.h * q);
    return { def: def, x: x, y: y, k: k, q: q, el: el, lids: lids, body: body, upper: upper, shadow: sh,
      t: Math.random() * 10, look: 0, lookTo: 0, blinkIn: 1.5 + Math.random() * 2, blink: 0, hop: -1, fid: null, fidIn: 1.2 };
  }

  // Fold the legs. Seen from the front a bending knee comes toward the camera, so the leg mostly
  // gets shorter and the knee moves out only a little. "bend" is how many image pixels the
  // hip-to-ankle distance shrinks. air = 0: feet planted, upper body drops. air = 1: feet tuck up.
  function legs(c, bend, air, hs, lean) {
    var q = c.q, uo = bend * (1 - air), fo = -bend * air, D2R = 180 / Math.PI, splay = 5 / D2R * Math.min(1, bend / 30);
    c.upper.style.transform = 'translate(' + hs * q + 'px,' + uo * q + 'px) rotate(' + lean + 'deg)';
    c.def.legs.forEach(function (L) {
      var wl = c.walk ? Math.pow(Math.max(0, Math.sin(c.walkPh + (L.s === 'L' ? 0 : Math.PI))), 0.8) * 52 * c.walk : 0;   // this foot's lift in a walking step
      var H0 = L.hip, K0 = L.knee, A0 = L.ankle, hx = H0[0] + hs, hy = H0[1] + uo, ax = A0[0], ay = A0[1] + fo - wl;
      var l1 = Math.hypot(K0[0] - H0[0], K0[1] - H0[1]), l2 = Math.hypot(A0[0] - K0[0], A0[1] - K0[1]);
      var D = Math.hypot(ax - hx, ay - hy), sc = D / ((l1 + l2) * Math.cos(splay));
      l1 *= sc; l2 *= sc; D = Math.min(l1 + l2 - 0.001, D);
      var phi = Math.atan2(ax - hx, ay - hy), al = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + D * D - l2 * l2) / (2 * l1 * D))));
      var p1 = phi + L.out * al, kx = hx + l1 * Math.sin(p1), ky = hy + l1 * Math.cos(p1), p2 = Math.atan2(ax - kx, ay - ky);
      var r1 = -(p1 - Math.atan2(K0[0] - H0[0], K0[1] - H0[1])) * D2R, r2 = -(p2 - Math.atan2(A0[0] - K0[0], A0[1] - K0[1])) * D2R;
      c.el['thigh' + L.s].style.transform = 'translate(' + hs * q + 'px,' + uo * q + 'px) rotate(' + r1 + 'deg) scaleY(' + sc + ')';
      c.el['shin' + L.s].style.transform = 'translate(' + (kx - K0[0]) * q + 'px,' + (ky - K0[1]) * q + 'px) rotate(' + r2 + 'deg) scaleY(' + sc + ')';
      c.el['foot' + L.s].style.transform = 'translateY(' + (fo - wl) * q + 'px)';
    });
  }

  function ease(p) { p = Math.max(0, Math.min(1, p)); return p * p * (3 - 2 * p); }

  function tick(c, dt) {
    var d = c.def, q = c.q; c.t += dt;
    var ph = c.t * 2 * Math.PI / 3.2, b = Math.sin(ph) * 0.5 + 0.5;       // breath 0..1
    // fidgets: every few seconds a glance, a shrug or a bounce on the toes
    c.fidIn -= dt;
    if (c.fidIn <= 0 && !c.fid && c.hop < 0) { c.fid = { type: ['glance', 'shrug', 'bounce', 'glance'][Math.floor(Math.random() * 4)], t: 0, dir: Math.random() < 0.5 ? -1 : 1 }; }
    var glance = 0, shrug = 0, bounce = 0;
    if (c.fid) {
      c.fid.t += dt; var f = c.fid, len = f.type === 'glance' ? 1.6 : f.type === 'shrug' ? 0.9 : 0.7, p = f.t / len;
      if (p >= 1) { c.fid = null; c.fidIn = 1.8 + Math.random() * 2.6; }
      else if (f.type === 'glance') glance = f.dir * Math.min(1, Math.min(p, 1 - p) * 5);
      else if (f.type === 'shrug') shrug = Math.sin(Math.PI * p);
      else bounce = Math.sin(Math.PI * p);
    }
    // hop: crouch, push off, tuck in the air, land into a crouch, stand up
    var up = 0, bend = bounce * bounce * 8, air = 0, fling = 0, sx = 1, sy = 1;
    if (c.hop >= 0) {
      c.hop += dt; var h = c.hop;
      if (h < 0.2) { bend = 26 * ease(h / 0.2); fling = -bend / 26; }
      else if (h < 0.3) { bend = 26 * (1 - ease((h - 0.2) / 0.1)); fling = 1 - bend / 26 * 2; }
      else if (h < 0.72) { var pp = (h - 0.3) / 0.42, sn = Math.sin(Math.PI * pp); up = 84 * 4 * pp * (1 - pp); bend = 22 * sn * sn; air = 1; fling = 1; }
      else if (h < 0.84) { bend = 22 * ease((h - 0.72) / 0.12); fling = 1 - bend / 22; }
      else if (h < 1.1) { bend = 22 * (1 - ease((h - 0.84) / 0.26)); }
      else c.hop = -1;
    }
    var shk = 0; if (c.shake > 0) { c.shake -= dt; shk = Math.sin(c.shake * 20) * 8 * Math.min(1, c.shake * 2.5); }   // shaking the head: "no"
    var grow = 0.03 * b + 0.012 * shrug, lift = function (yy) { return -(d.hip - yy) * q * grow; };
    c.look += (Math.max(-1, Math.min(1, c.lookTo + glance)) - c.look) * Math.min(1, dt * 6);
    // weight shift: the hips drift sideways and the upper body leans, while the feet stay planted
    // The walk is a puppet strut: he rocks from foot to foot, the free foot swings up with a bent knee, the hips and
    // shoulders roll against each other, the arms swing wide and the whole body leans into the direction of travel.
    var wk = c.walk || 0; if (wk) c.walkPh = (c.walkPh || 0) + dt * 9.5;
    var ws = wk ? Math.sin(c.walkPh) : 0, wdir = (c.walkDir || 0) * wk, rock = ws * 2.6 * wk;
    var sway = Math.sin(c.t * 1.15) * 1.2 * (1 - wk) - rock * 0.9 + wdir * 1.5, shift = Math.sin(c.t * 1.15) * 10 * (1 - wk) + ws * 16 * wk;
    if (wk) { var beat = Math.abs(ws); up += beat * 13 * wk; sy *= 1 + 0.035 * beat * wk; sx *= 1 - 0.02 * beat * wk; }
    legs(c, bend, air, shift, sway);
    c.el.torso.style.transform = 'scale(' + (1 + 0.012 * b) + ',' + (1 + grow) + ')';
    c.el.head.style.transform = 'translate(' + c.look * 2 + 'px,' + (lift(300) + Math.sin(c.t * 1.6) * 1.2 + shrug * 2 - fling * 2) + 'px) rotate(' + (c.look * 7 + Math.sin(c.t * 0.9) * 2.4 - sway * 0.6 + shk) + 'deg)';
    var sw = Math.sin(ph - 0.6) * 2.2, arm = 1 + sw + shrug * 2 + bounce * 3 + fling * 4;
    var wa = wk ? Math.sin(c.walkPh + 0.5) * 9 * wk : 0;
    c.el.armL.style.transform = 'translateY(' + (lift(400) - shrug * 7 - Math.max(0, fling) * 5) + 'px) rotate(' + (arm + wa) + 'deg)';
    c.el.armR.style.transform = 'translateY(' + (lift(400) - shrug * 7 - Math.max(0, fling) * 5) + 'px) rotate(' + (-arm + wa) + 'deg)';
    // blink
    c.blinkIn -= dt;
    if (c.blinkIn <= 0) { c.blink = 0.13; c.blinkIn = 2.2 + Math.random() * 3.2; }
    if (c.blink > 0) c.blink -= dt;
    var op = c.blink > 0 ? 1 : 0; c.lids.forEach(function (l) { l.style.opacity = op; });
    c.body.style.transform = 'translateY(' + -up + 'px) rotate(' + (rock + wdir * 2) + 'deg) skewX(' + -wdir * 2 + 'deg) scale(' + c.k * sx + ',' + c.k * sy + ')';
    var s = 1 - up / 220; c.shadow.style.transform = 'scale(' + c.k * s + ')'; c.shadow.style.opacity = 0.55 + 0.45 * s;
  }

  // ---------- side view, for walking ----------
  // One profile picture caught mid-stride is cut into head, torso, two arms and two legs. The legs swing from the hip like a
  // pair of compasses, the body rises as each leg passes under it, and the arms swing against the legs. How far the cycle
  // has turned is driven by how far the character has actually moved, so the feet do not slide on the floor.
  var SIDES = {
    bob: {
      img: 'bob_side.webp', w: 1024, h: 1536, hip: [470, 850], floor: 1438, legRest: [34, -32], armRest: [33.5, -46.5], swing: 19, armSwing: 24, leg: 630, rise: 62,
      parts: {
        farArm:  [[[560,470],[640,500],[700,610],[870,690],[925,740],[925,835],[830,835],[770,790],[680,715],[580,640],[560,580]], [575,500]],
        legA:    [[[378,800],[470,800],[470,932],[455,945],[300,1210],[225,1330],[280,1390],[280,1445],[70,1445],[70,1285],[105,1275],[158,1200],[262,1040],[318,960],[365,880]], [470,850]],
        legB:    [[[470,800],[565,800],[600,880],[632,940],[690,1040],[765,1200],[815,1295],[950,1295],[950,1445],[725,1445],[725,1380],[640,1230],[575,1105],[498,985],[470,932]], [470,850]],
        head:    [[[255,55],[640,55],[640,345],[580,400],[455,400],[432,335],[255,335]], [495,375]],
        torso:   [[[430,348],[575,385],[600,470],[600,560],[580,600],[572,700],[566,805],[376,805],[378,760],[398,690],[402,600],[398,470]], [470,850]],
        nearArm: [[[325,395],[505,395],[505,585],[400,600],[352,625],[292,705],[238,785],[240,905],[100,915],[100,800],[150,775],[212,695],[258,615],[305,555]], [440,450]]
      }
    }
  };
  function makeSide(spec, x, y, k, parent) {
    var q = 0.5, root = document.createElement('div'), body = document.createElement('div'), rig = document.createElement('div'), upper = document.createElement('div'), sh = document.createElement('div'), el = {};
    root.className = 'char'; root.style.left = x + 'px'; root.style.top = y + 'px'; root.style.display = 'none';
    sh.className = 'shadow'; body.className = 'body'; rig.className = 'rig'; upper.className = 'rig';
    rig.style.left = -spec.hip[0] * q + 'px'; rig.style.top = -spec.floor * q + 'px';
    upper.style.transformOrigin = spec.hip[0] * q + 'px ' + spec.hip[1] * q + 'px';
    ['farArm', 'legA', 'legB', 'head', 'torso', 'nearArm'].forEach(function (n) {
      var e = document.createElement('div'), P = spec.parts[n]; e.className = 'part'; e.style.backgroundImage = 'url(' + spec.img + ')';
      cut(e, P[0], P[1], q, spec.w, spec.h); el[n] = e; (n === 'legA' || n === 'legB' ? rig : upper).appendChild(e);
    });
    rig.insertBefore(upper, rig.firstChild); rig.insertBefore(el.farArm, upper); upper.appendChild(el.head); upper.appendChild(el.torso); upper.appendChild(el.nearArm);
    rig.appendChild(upper);                                  // back to front: far arm, legs, then head, torso and near arm
    body.appendChild(rig); root.appendChild(sh); root.appendChild(body); parent.appendChild(root);
    var R = Math.PI / 180, L = spec.leg, half = (spec.legRest[0] - spec.legRest[1]) / 2 * R;
    var S = { root: root, el: el, k: k, phase: 0, dir: 1, step: 2 * L * Math.sin(spec.swing * R) * q * k,
      show: function (on) { root.style.display = on ? 'block' : 'none'; },
      pose: function () {
        var p = S.phase, c = Math.cos(p), sn = Math.sin(p), a1 = spec.swing * c, a2 = -a1, l1 = Math.max(0, sn), l2 = Math.max(0, -sn);
        var rise = spec.rise * (Math.cos(a1 * R) - Math.cos(half)) / (1 - Math.cos(half)) * q;   // how far the hips come up as the legs close
        el.legA.style.transform = 'translateY(' + -rise + 'px) rotate(' + (a1 - spec.legRest[0]) + 'deg) scaleY(' + (1 - 0.09 * l1) + ')';
        el.legB.style.transform = 'translateY(' + -rise + 'px) rotate(' + (a2 - spec.legRest[1]) + 'deg) scaleY(' + (1 - 0.09 * l2) + ')';
        upper.style.transform = 'translateY(' + -rise + 'px) rotate(' + (2.5 + 1.2 * Math.sin(2 * p)) + 'deg)';
        el.farArm.style.transform = 'translateY(' + -rise + 'px) rotate(' + (-spec.armSwing * c - spec.armRest[1]) + 'deg)';
        el.nearArm.style.transform = 'rotate(' + (spec.armSwing * c - spec.armRest[0]) + 'deg)';
        el.head.style.transform = 'rotate(' + (-2 - 1.5 * Math.sin(2 * p)) + 'deg)';
        body.style.transform = 'scale(' + S.k * S.dir + ',' + S.k + ')';
        sh.style.transform = 'scale(' + S.k * 1.25 + ',' + S.k + ')';
      } };
    S.pose(); return S;
  }

  window.Rig = { CHARS: CHARS, SIDES: SIDES, makeChar: makeChar, makeSide: makeSide, tick: tick, cut: cut };
})();
