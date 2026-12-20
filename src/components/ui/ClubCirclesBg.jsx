import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ClubCirclesBg.css';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_COLORS = {
  c1: '#01005A',
  c2: '#1D2244',
  c3: '#010087',
  c4: '#030722',
  c5: '#0100E1',
  c6: '#0100B4',
};

export default function ClubCirclesBg({
  colors = DEFAULT_COLORS,
  mode = 'functional',
}) {
  const wrapRef = useRef(null);

  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;

    const mm = gsap.matchMedia();

    /* حركة تمرير (Parallax) هندسية ناعمة مرتبطة بالتمرير */
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.club-circle-layer').forEach((layer) => {
          const speed = Number(layer.dataset.scrollSpeed || 1);
          gsap.to(layer, {
            y: speed * -90,
            ease: 'none',
            scrollTrigger: {
              trigger: document.documentElement,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 1.2,
            },
          });
        });

        /* تنفس بطيء وهادئ للدوائر الصغيرة فقط */
        gsap.to('.club-circle-pulse', {
          scale: 1.07,
          transformOrigin: 'center center',
          duration: 5.5,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
          stagger: 1.4,
        });
      }, el);

      return () => ctx.revert();
    });

    /* استجابة لطيفة لحركة المؤشر على الشاشات المزودة بفأرة فقط */
    mm.add('(pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
      const nodes = Array.from(el.querySelectorAll('.club-circle-node'));
      const movers = nodes.map((node) => ({
        depth: Number(node.dataset.depth || 1),
        xTo: gsap.quickTo(node, 'x', { duration: 1.1, ease: 'power3.out' }),
        yTo: gsap.quickTo(node, 'y', { duration: 1.1, ease: 'power3.out' }),
      }));

      const onMove = (e) => {
        const nx = e.clientX / window.innerWidth - 0.5;
        const ny = e.clientY / window.innerHeight - 0.5;
        movers.forEach(({ depth, xTo, yTo }) => {
          xTo(nx * depth * 32);
          yTo(ny * depth * 24);
        });
      };

      const onLeave = () => {
        movers.forEach(({ xTo, yTo }) => {
          xTo(0);
          yTo(0);
        });
      };

      window.addEventListener('pointermove', onMove, { passive: true });
      document.documentElement.addEventListener('pointerleave', onLeave, { passive: true });

      return () => {
        window.removeEventListener('pointermove', onMove);
        document.documentElement.removeEventListener('pointerleave', onLeave);
      };
    });

    return () => mm.revert();
  }, []);

  const palette = { ...DEFAULT_COLORS, ...colors };

  return (
    <div
      ref={wrapRef}
      className={`club-circles-bg is-${mode}`}
      aria-hidden="true"
    >
      <svg
        className="club-circles-svg"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {/* الدائرة الكبرى 1 — زاوية علوية يمنى */}
        <g className="club-circle-layer" data-scroll-speed="0.85">
          <circle
            className="club-circle-node club-circle-shape"
            data-depth="0.9"
            cx="1310"
            cy="140"
            r="340"
            fill={palette.c1}
          />
        </g>

        {/* الدائرة الكبرى 2 — زاوية سفلية يسرى */}
        <g className="club-circle-layer" data-scroll-speed="-0.75">
          <circle
            className="club-circle-node club-circle-shape"
            data-depth="-0.8"
            cx="120"
            cy="820"
            r="360"
            fill={palette.c2}
          />
        </g>

        {/* دائرة متوسطة 3 — أعلى اليسار */}
        <g className="club-circle-layer" data-scroll-speed="1.35">
          <circle
            className="club-circle-node club-circle-shape"
            data-depth="1.35"
            cx="210"
            cy="170"
            r="150"
            fill={palette.c3}
          />
        </g>

        {/* دائرة متوسطة 4 — أسفل اليمين */}
        <g className="club-circle-layer" data-scroll-speed="-1.15">
          <circle
            className="club-circle-node club-circle-shape"
            data-depth="-1.1"
            cx="1250"
            cy="790"
            r="210"
            fill={palette.c4}
          />
        </g>

        {/* دائرة مصمتة بؤرية 5 — حافة يسارية */}
        <g className="club-circle-layer" data-scroll-speed="1.8">
          <circle
            className="club-circle-node club-circle-shape club-circle-pulse"
            data-depth="1.8"
            cx="118"
            cy="460"
            r="46"
            fill={palette.c5}
          />
        </g>

        {/* دائرة مصمتة بؤرية 6 — حافة يمينية */}
        <g className="club-circle-layer" data-scroll-speed="-1.6">
          <circle
            className="club-circle-node club-circle-shape club-circle-pulse"
            data-depth="-1.6"
            cx="1345"
            cy="495"
            r="62"
            fill={palette.c6}
          />
        </g>
      </svg>
    </div>
  );
}
