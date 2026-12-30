(function () {
const { CompositionStage, useComposition, Easing, animate, clamp, useTweaks, TweaksPanel, TweakSection, TweakToggle, TweakRadio } = window;

const W = 1280, H = 800;
const INK = '#1B5FBA', INK2 = '#1B5FBA', PINK = '#FFCADB', STAR = '#FFC93C', ROLE = '#3D72B5';
const SERIF = "'The Silver Editorial','Noto Serif Display',serif";
const SANS = "'SVN-Gilroy','Be Vietnam Pro',sans-serif";
const SCRIPT = "'Great Vibes',cursive";

const MOTION = {
  enter: (start, end, from = 0, to = 1) => animate({ from, to, start, end, ease: Easing.easeOutCubic }),
  pop: (start, end) => animate({ from: 0, to: 1, start, end, ease: Easing.easeOutBack }),
  draw: (start, end, from = 0, to = 1) => animate({ from, to, start, end, ease: Easing.easeInOutSine }),
};

const rg = (x, y, w, h) => `radial-gradient(closest-side,#000 97%,#0000) ${x}% ${y}%/${w}% ${h}% no-repeat`;
const PUFF = [rg(8.8,73,32,48), rg(36.7,30,40,60), rg(75,41.3,36,54), rg(96,73,26,39), rg(55.9,83,66,34)].join(',');
const BANK = [rg(4,60,16,70), rg(17,35,20,90), rg(33,55,18,75), rg(48,25,22,100), rg(64,50,18,80), rg(79,30,20,90), rg(95,60,16,70), 'linear-gradient(#000,#000) 0 100%/100% 45% no-repeat'].join(',');

function Paper({ x, y, w, h, tint = '#FFFFFF', bank, style }) {
  const m = bank ? BANK : PUFF;
  return (
    <div style={{ position: 'absolute', left: x, top: y, width: w, height: h, filter: 'drop-shadow(0 14px 16px rgba(40,110,190,.2)) drop-shadow(0 2px 2px rgba(40,110,190,.14))', pointerEvents: 'none', ...style }}>
      <div style={{ width: '100%', height: '100%', background: `url('assets/cloud-crumple.png') center/cover,${tint}`, mask: m, WebkitMask: m }} />
    </div>
  );
}

const LAYOUTS = {
  '1a': {
    bg: 'linear-gradient(180deg,#BFDAF7 0%,#DEEDFC 60%,#F7E6EE 100%)',
    sun: { x: 700, y: 120, s: 560 },
    puffs: [[-60, 90, 300, 170, '#FFFFFF'], [560, 40, 220, 130, '#F2FAFF']],
    banks: [[-120, 560, 760, 280, '#E6F6FE'], [520, 600, 900, 260, '#F2FAFF'], [-80, 650, 1440, 220, '#FFFFFF']],
    win: { x: 850, y: 90, w: 300, h: 420, r: 0 },
    stars: [[800, 120, 28], [1180, 360, 18], [890, 50, 14]],
    path: [[-120, 240], [200, -80], [520, 0], [640, 150]], amp: 70, waves: 3, planeSize: 52,
    role: { left: 64, top: 570 },
    sign: { right: 120, bottom: 44 },
    hiAlways: false, hi: { x: 1104, y: 108 },
  },
  '1b': {
    bg: 'linear-gradient(180deg,#A9CDF3 0%,#DEEDFC 55%,#FFE9DA 100%)',
    sun: null,
    puffs: [[40, 80, 260, 150, '#FFFFFF'], [1000, 60, 240, 140, '#FFFFFF']],
    banks: [[-100, 580, 620, 240, '#F2FAFF'], [700, 590, 700, 240, '#E6F6FE'], [-60, 640, 1400, 200, '#FFFFFF']],
    win: { x: 500, y: 190, w: 240, h: 340, r: -4 },
    stars: [[470, 230, 30], [800, 470, 20], [560, 150, 14]],
    path: [[300, 880], [700, 760], [960, 620], [1080, 540]], amp: 60, waves: 3, planeSize: 46,
    role: { center: true, top: 612 },
    sign: null,
    hiAlways: true, hi: { x: 730, y: 200 },
  },
};

const bezF = (P, amp, waves) => {
  const cx = P[3][0] - P[0][0], cy = P[3][1] - P[0][1], len = Math.hypot(cx, cy), nx = -cy / len, ny = cx / len;
  const base = (t, i) => { const u = 1 - t; return u*u*u*P[0][i] + 3*u*u*t*P[1][i] + 3*u*t*t*P[2][i] + t*t*t*P[3][i]; };
  const at = (t, i) => base(t, i) + (i ? ny : nx) * amp * Math.sin(waves * Math.PI * t) * Math.sin(Math.PI * t);
  return { at, d: (t, i) => (at(Math.min(1, t + 0.002), i) - at(Math.max(0, t - 0.002), i)) / 0.004 };
};

const Par = ({ m, k, children }) => (
  <div style={{ position: 'absolute', inset: 0, transform: `translate(${m.x * k}px,${m.y * k * 0.6}px)`, transition: 'transform .7s cubic-bezier(.2,.8,.2,1)', pointerEvents: 'none' }}>{children}</div>
);

function PaperPlane({ size }) {
  return (
    <svg viewBox="0 0 48 32" width={size} height={size * 0.67} style={{ display: 'block', filter: 'drop-shadow(0 6px 6px rgba(40,110,190,.25))' }}>
      <path d="M2 14 L46 2 L20 20 Z" fill="#FFFFFF" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M20 20 L46 2 L26 30 Z" fill="#E2F1F9" stroke={INK} strokeWidth="1.2" strokeLinejoin="round" />
    </svg>
  );
}

function Piece({ layout, clock, transparent }) {
  const L = LAYOUTS[layout] || LAYOUTS['1a'];
  const { T, CUES } = clock || useComposition();
  const end = CUES.Outro + 1.2;
  const [m, setM] = React.useState({ x: 0, y: 0 });
  const [hov, setHov] = React.useState(false);
  const onMove = e => { const r = e.currentTarget.getBoundingClientRect(); setM({ x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 }); };

  const out = 1 - MOTION.enter(CUES.Outro, CUES.Outro + 0.7)(T);
  const sink = MOTION.draw(CUES.Outro + 0.1, end)(T);
  const idle = MOTION.enter(CUES.Hold, CUES.Hold + 0.8)(T);
  const ph = T - CUES.Hold;
  const cam = 1.06 - 0.06 * MOTION.enter(0, CUES.Title + 0.6)(T) + MOTION.draw(CUES.Hold, CUES.Outro, 0, 0.025)(T) + 0.035 * sink;

  // paper banks rise
  const bankY = i => {
    const p = MOTION.pop(0.1 + i * 0.22, 0.9 + i * 0.22)(T);
    return (1 - p) * 320 + sink * 340 + Math.sin(ph * 1.3 + i * 1.7) * 6 * idle;
  };
  const puffX = i => {
    const p = MOTION.enter(0.3 + i * 0.25, 1.4 + i * 0.25)(T);
    const dir = i ? 1 : -1;
    return (1 - p) * dir * 800 + Math.sin(ph * 0.5 + i) * 14 * idle + sink * dir * 800;
  };

  // plane
  const B = bezF(L.path, L.amp, L.waves);
  const fl = MOTION.draw(CUES.Title - 0.2, CUES.Title + 1.9)(T);
  const bob = Math.sin(ph * 2.2) * 6 * idle;
  const px = B.at(fl, 0), py = B.at(fl, 1) + bob;
  const ang = Math.atan2(B.d(fl, 1), B.d(fl, 0)) * 180 / Math.PI + 15 + Math.sin(ph * 2.2 + 1) * 3 * idle;
  const trail = []; for (let k = 0; k <= 90; k++) { const t = fl * k / 90; trail.push(B.at(t, 0).toFixed(1) + ' ' + (B.at(t, 1) + (k === 90 ? bob : 0)).toFixed(1)); }
  const planeOut = MOTION.enter(CUES.Outro, CUES.Outro + 0.9)(T);

  // title letters
  const letterStyle = (i, base) => {
    const at = CUES.Title + 0.25 + i * 0.13;
    const p = MOTION.pop(at, at + 0.75)(T);
    const b = Math.sin(ph * 1.8 - i * 0.6) * 5 * idle;
    return { display: 'inline-block', opacity: clamp(p * 2.5, 0, 1) * out, transform: `translateY(${(1 - p) * 90 + b + (1 - out) * 40}px) rotate(${(1 - p) * -24}deg) scale(${0.35 + 0.65 * p})`, transformOrigin: '50% 85%', filter: `blur(${(1 - clamp(p, 0, 1)) * 8}px)`, ...base };
  };
  const gapW = layout === '1b' ? 236 * MOTION.draw(CUES.Window - 0.5, CUES.Window + 0.4)(T) : 0;

  // window
  const wp = MOTION.pop(CUES.Window - 0.2, CUES.Window + 0.7)(T);
  const swing = (1 - wp) * -16 + Math.sin(ph * 1.1) * 1.2 * idle;
  const winOp = clamp(wp * 2, 0, 1) * out;
  const shutter = Math.max(0.11, 1 - MOTION.draw(CUES.Window + 0.5, CUES.Window + 1.4)(T) + MOTION.draw(CUES.Outro - 0.2, CUES.Outro + 0.4)(T));
  const portraitY = (1 - MOTION.enter(CUES.Window + 0.6, CUES.Window + 1.6)(T)) * 50;
  const hiP = L.hiAlways ? MOTION.pop(CUES.Window + 1.2, CUES.Window + 1.8)(T) * out : 0;
  const role = MOTION.pop(CUES.Window + 0.8, CUES.Window + 1.6)(T) * out;
  const roleText = MOTION.enter(CUES.Window + 1.1, CUES.Window + 1.8)(T) * out;
  const meta = MOTION.enter(CUES.Title + 0.9, CUES.Title + 1.7)(T) * out;
  const sign = MOTION.draw(CUES.Window + 1.2, CUES.Window + 2.2)(T) * out;
  const sunP = MOTION.enter(CUES.Window - 0.4, CUES.Window + 1.2)(T) * out;
  const tw = i => clamp((Math.sin(ph * 2.4 + i * 1.9) * 0.5 + 0.5) * 0.6 + 0.4 * idle, 0, 1) * MOTION.pop(CUES.Window + 1 + i * 0.15, CUES.Window + 1.5 + i * 0.15)(T) * out;

  const w = L.win, pad = Math.round(w.w * 0.053), iw = w.w - 2 * pad, s = iw / 268;
  const inCloud = (((T - CUES.Window) * 22) % 420) - 180;

  return (
    <div data-screen-label={'Bìa động ' + layout + ' · ' + Math.floor(T) + 's'} onMouseMove={onMove} onMouseLeave={() => { setM({ x: 0, y: 0 }); setHov(false); }}
      style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: transparent ? 'transparent' : L.bg }}>
      <div style={{ position: 'absolute', inset: 0, transform: `scale(${cam})`, transformOrigin: '50% 55%' }}>
        {L.sun && <div style={{ position: 'absolute', left: L.sun.x, top: L.sun.y, width: L.sun.s, height: L.sun.s, borderRadius: '50%', background: 'radial-gradient(closest-side,#FFE3C7,#FFD3DF 70%,transparent 71%)', opacity: 0.9 * sunP, transform: `scale(${0.7 + 0.3 * sunP}) translateY(${(1 - sunP) * 80}px)` }} />}

        <Par m={m} k={-8}>
          {L.puffs.map((p, i) => <Paper key={i} x={p[0]} y={p[1] + Math.sin(ph * 1.2 + i) * 5 * idle} w={p[2]} h={p[3]} tint={p[4]} style={{ transform: `translateX(${puffX(i)}px)` }} />)}
        </Par>

        {/* meta pills */}
        <div style={{ position: 'absolute', left: 64, right: 64, top: 52, display: 'flex', justifyContent: 'space-between', fontFamily: SANS, fontSize: 13, letterSpacing: '.28em', color: INK, opacity: meta, transform: `translateY(${(1 - meta) * -24}px)` }}>
        </div>

        {/* trail + plane */}
        <svg viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', opacity: 1 - planeOut }}>
          <path d={'M' + trail.join(' L')} fill="none" stroke={INK} strokeWidth="1.6" strokeDasharray="3 10" strokeLinecap="round" opacity="0.55" />
        </svg>
        <div style={{ position: 'absolute', left: px - L.planeSize * 0.9, top: py - L.planeSize * 0.15, transform: `rotate(${ang}deg) translate(${planeOut * 300}px,0)`, transformOrigin: '90% 15%', opacity: (fl > 0 ? 1 : 0) * (1 - planeOut) }}>
          <PaperPlane size={L.planeSize} />
        </div>

        {/* title */}
        <Par m={m} k={-10}>
          {layout === '1b' ? (
            <p style={{ position: 'absolute', left: 0, right: 0, top: 250, textAlign: 'center', fontFamily: SERIF, fontSize: 258, lineHeight: 1, letterSpacing: '-.05em', color: INK, whiteSpace: 'nowrap' }}>
              {'Port'.split('').map((c, i) => <span key={'a' + i} style={letterStyle(i)}>{c}</span>)}
              <span style={{ display: 'inline-block', width: gapW }} />
              {'folio'.split('').map((c, i) => <span key={'b' + i} style={letterStyle(i + 4, { fontStyle: 'italic' })}>{c}</span>)}
            </p>
          ) : (
            <div style={{ position: 'absolute', left: 48, top: 110, fontFamily: SERIF, fontSize: 268, lineHeight: 0.82, letterSpacing: '-.045em', color: INK }}>
              <div style={{ whiteSpace: 'nowrap' }}>{'Port'.split('').map((c, i) => <span key={i} style={letterStyle(i)}>{c}</span>)}</div>
              <div style={{ whiteSpace: 'nowrap', marginLeft: 130, fontStyle: 'italic' }}>{'folio'.split('').map((c, i) => <span key={i} style={letterStyle(i + 4)}>{c}</span>)}</div>
            </div>
          )}
        </Par>

        {/* window */}
        <Par m={m} k={14}>
          <div onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
            style={{ position: 'absolute', left: w.x, top: w.y, width: w.w, height: w.h, pointerEvents: 'auto', cursor: 'pointer', borderRadius: '50% / 38%', padding: pad, background: 'linear-gradient(160deg,#FFFFFF,#E2F1F9)', boxShadow: '0 40px 60px -34px rgba(40,110,190,.55),0 0 0 8px rgba(255,255,255,.4),inset 0 -6px 10px rgba(40,110,190,.12)', opacity: winOp, transform: `translateY(${(1 - wp) * -60}px) rotate(${w.r + swing + (hov ? -2 : 0)}deg) scale(${0.75 + 0.25 * wp})`, transformOrigin: '50% 0%' }}>
            <div style={{ position: 'relative', width: '100%', height: '100%', borderRadius: '50% / 38%', overflow: 'hidden', boxShadow: 'inset 0 0 0 3px #CFE6F4', background: 'linear-gradient(180deg,#86D5FE 0%,#A3E0FD 45%,#D5F3FE 80%,#F4FBFF 100%)' }}>
              <div style={{ position: 'absolute', inset: 0, transform: `translate(${m.x * -18}px,${m.y * -8}px)`, transition: 'transform .7s' }}>
                <Paper x={inCloud * s} y={250 * s} w={200 * s} h={130 * s} />
                <Paper x={(inCloud - 230) * s} y={90 * s} w={130 * s} h={84 * s} tint="#F2FAFF" />
              </div>
              <img alt="Chân dung Khánh Vân" src="assets/portrait.webp" style={{ position: 'absolute', left: -186 * s + m.x * 6, top: -80 * s + portraitY, width: 640 * s, maxWidth: 'none', transition: 'left .7s' }} />
              <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: `${shutter * 100}%`, transform: hov ? 'translateY(-100%)' : 'none', transition: 'transform .5s cubic-bezier(.2,.8,.2,1)', background: 'repeating-linear-gradient(180deg,#F2FAFF 0 15px,#D3EAF6 15px 17px)', borderBottom: '6px solid #BEDDF0' }} />
            </div>
          </div>
          <div style={{ position: 'absolute', left: L.hi.x, top: L.hi.y, width: 84, height: 84, borderRadius: '50%', background: PINK, display: 'grid', placeItems: 'center', fontFamily: SCRIPT, fontSize: 36, color: INK2, boxShadow: '0 10px 20px -8px rgba(40,110,190,.4)', transform: `scale(${Math.max(hiP, hov ? 1.08 : 0)}) rotate(${12 + (hov ? 10 : 0) + Math.sin(ph * 2) * 4 * idle}deg)`, transition: 'transform .45s cubic-bezier(.3,1.7,.5,1)' }}>Hi!</div>
          {L.stars.map((st, i) => { const v = tw(i); return <span key={i} style={{ position: 'absolute', left: st[0], top: st[1], fontSize: st[2], lineHeight: 1, color: STAR, opacity: v, transform: `scale(${0.5 + 0.5 * v}) rotate(${v * 45}deg)` }}>✦</span>; })}
                  </Par>

        {/* paper banks */}
        {L.banks.map((b, i) => <Paper key={i} bank x={b[0]} y={b[1]} w={b[2]} h={b[3]} tint={b[4]} style={{ transform: `translate(${m.x * -(14 + i * 10)}px,${bankY(i)}px)`, transition: 'none' }} />)}

        <Par m={m} k={14}>{false && <p style={{ position: 'absolute', right: L.sign.right, bottom: L.sign.bottom, fontFamily: SCRIPT, fontSize: 58, lineHeight: 1.2, color: INK2, whiteSpace: 'nowrap', zIndex: 3, clipPath: `inset(-20% ${(1 - sign) * 100}% -20% -4%)` }}>Khánh Vân</p>}</Par>
        {/* role pill */}
        <div style={{ position: 'absolute', top: L.role.top, left: L.role.center ? 0 : L.role.left, right: L.role.center ? 0 : 'auto', display: 'flex', justifyContent: L.role.center ? 'center' : 'flex-start', pointerEvents: 'none', filter: 'drop-shadow(0 12px 18px rgba(40,110,190,.22))' }}>
          <div style={{ display: 'flex', alignItems: 'stretch', background: '#FFFFFF', borderRadius: 12, WebkitMask: 'radial-gradient(circle 9px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 9px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat', mask: 'radial-gradient(circle 9px at 0 50%,#0000 98%,#000) left/51% 100% no-repeat,radial-gradient(circle 9px at 100% 50%,#0000 98%,#000) right/51% 100% no-repeat', opacity: clamp(role * 2, 0, 1), transform: `scale(${0.5 + 0.5 * role}) translateY(${(1 - role) * 20}px)`, transformOrigin: L.role.center ? '50% 50%' : '0% 50%' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 14, padding: '14px 30px 16px' }}>
              <span style={{ fontSize: 16, lineHeight: 1, color: STAR, display: 'inline-block', transform: `rotate(${(1 - roleText) * -180 + Math.sin(ph * 1.5) * 12 * idle}deg)` }}>✦</span>
              <p style={{ fontFamily: SERIF, fontSize: 32, lineHeight: 1, color: INK, whiteSpace: 'nowrap', opacity: roleText, transform: `translateX(${(1 - roleText) * -10}px)` }}>Branding Executive</p>
              <span style={{ fontSize: 16, lineHeight: 1, color: STAR, display: 'inline-block', transform: `rotate(${(1 - roleText) * 180 - Math.sin(ph * 1.5) * 12 * idle}deg)` }}>✦</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const TWEAK_DEFAULTS = window.COVER_TWEAKS || { motionEditor: true, layout: '1a' };

function CoverAnim() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  return (
    <React.Fragment>
      <CompositionStage width={W} height={H} bg="#DEEDFC" scenes={window.OM_SCENES} playback={window.OM_PLAYBACK}>
        <Piece layout={t.layout || '1a'} />
      </CompositionStage>
      <TweaksPanel>
        <TweakSection label="Bìa động" />
        <TweakRadio label="Bố cục" value={t.layout || '1a'} options={['1a', '1b']} onChange={v => setTweak('layout', v)} />
        <TweakToggle label="Motion editor" value={t.motionEditor} onChange={v => setTweak('motionEditor', v)} />
      </TweaksPanel>
    </React.Fragment>
  );
}

window.CoverAnim = CoverAnim;

const LIVE_CUES = { Sky: 0, Title: 1.4, Window: 3.8, Hold: 5.8, Outro: 1e6 };
function CoverLive({ layout }) {
  const ref = React.useRef(null);
  const [scale, setScale] = React.useState(1);
  const [T, setT] = React.useState(0);
  React.useEffect(() => {
    const el = ref.current; if (!el) return;
    const ro = new ResizeObserver(() => setScale(el.clientWidth / W)); ro.observe(el);
    let raf, t0 = null;
    const tick = now => { if (t0 === null) t0 = now; setT((now - t0) / 1000); raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => { ro.disconnect(); cancelAnimationFrame(raf); };
  }, []);
  return (
    <div ref={ref} style={{ position: 'relative', width: '100%', aspectRatio: W + '/' + H, overflow: 'hidden' }}>
      <div style={{ position: 'absolute', left: 0, top: 0, width: W, height: H, transform: `scale(${scale})`, transformOrigin: '0 0' }}>
        <Piece layout={layout || '1a'} clock={{ T, CUES: LIVE_CUES }} transparent />
      </div>
    </div>
  );
}
window.CoverLive = CoverLive;
})();
