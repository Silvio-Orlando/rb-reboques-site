import { useEffect, useRef } from "react";

/**
 * Faíscas de solda no fundo do topo da página.
 * Saem de um ponto que segue o mouse (ou o dedo); paradas, ficam num ponto fixo.
 * Desligadas para quem prefere menos movimento.
 */
export default function Faiscas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const menosMovimento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let w = 0, h = 0, dpr = 1, raf = 0, visivel = true;
    const fonte = { x: 0, y: 0, alvoX: 0, alvoY: 0 };
    const p = [];

    const medir = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth; h = canvas.clientHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fonte.alvoX = w * (w > 900 ? 0.74 : 0.8); fonte.alvoY = h * 0.42;
      if (!fonte.x) { fonte.x = fonte.alvoX; fonte.y = fonte.alvoY; }
    };

    const soltar = (n) => {
      for (let i = 0; i < n; i++) {
        const ang = -Math.PI / 2 + (Math.random() - 0.5) * Math.PI * 1.6;
        const v = 1.5 + Math.random() * 5;
        p.push({ x: fonte.x, y: fonte.y, vx: Math.cos(ang) * v, vy: Math.sin(ang) * v, vida: 1, dec: 0.008 + Math.random() * 0.02, px: fonte.x, py: fonte.y });
      }
    };

    const quadro = () => {
      fonte.x += (fonte.alvoX - fonte.x) * 0.08;
      fonte.y += (fonte.alvoY - fonte.y) * 0.08;
      ctx.clearRect(0, 0, w, h);

      // brilho no ponto de solda
      const g = ctx.createRadialGradient(fonte.x, fonte.y, 0, fonte.x, fonte.y, 90);
      g.addColorStop(0, "rgba(255,236,180,.55)"); g.addColorStop(0.25, "rgba(251,191,36,.22)"); g.addColorStop(1, "rgba(245,158,11,0)");
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(fonte.x, fonte.y, 90, 0, Math.PI * 2); ctx.fill();

      soltar(p.length < 260 ? 4 : 1);
      ctx.globalCompositeOperation = "lighter";
      for (let i = p.length - 1; i >= 0; i--) {
        const s = p[i];
        s.px = s.x; s.py = s.y;
        s.vy += 0.12; s.vx *= 0.99;
        s.x += s.vx; s.y += s.vy; s.vida -= s.dec;
        if (s.y > h - 2 && s.vy > 0) { s.y = h - 2; s.vy *= -0.35; s.vx *= 0.6; }
        if (s.vida <= 0) { p.splice(i, 1); continue; }
        ctx.strokeStyle = `rgba(255,${170 + 70 * s.vida | 0},${60 * s.vida | 0},${s.vida})`;
        ctx.lineWidth = 1.6 * s.vida + 0.4;
        ctx.beginPath(); ctx.moveTo(s.px, s.py); ctx.lineTo(s.x, s.y); ctx.stroke();
      }
      ctx.globalCompositeOperation = "source-over";
      if (visivel) raf = requestAnimationFrame(quadro);
    };

    const mover = (e) => {
      const r = canvas.getBoundingClientRect();
      const t = e.touches ? e.touches[0] : e;
      const x = t.clientX - r.left, y = t.clientY - r.top;
      if (y < 0 || y > r.height) return;
      fonte.alvoX = x; fonte.alvoY = y;
    };

    medir();
    window.addEventListener("resize", medir);
    if (menosMovimento) return () => window.removeEventListener("resize", medir);

    const io = new IntersectionObserver(([e]) => {
      visivel = e.isIntersecting;
      cancelAnimationFrame(raf);
      if (visivel) raf = requestAnimationFrame(quadro);
    });
    io.observe(canvas);
    window.addEventListener("pointermove", mover, { passive: true });
    window.addEventListener("touchmove", mover, { passive: true });

    return () => {
      cancelAnimationFrame(raf); io.disconnect();
      window.removeEventListener("resize", medir);
      window.removeEventListener("pointermove", mover);
      window.removeEventListener("touchmove", mover);
    };
  }, []);

  return <canvas ref={ref} className="faiscas" aria-hidden="true" />;
}
