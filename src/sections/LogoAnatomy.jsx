import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './LogoAnatomy.css';

gsap.registerPlugin(ScrollTrigger);

export default function LogoAnatomy({ brandName = 'the Club.', manifesto = [] }) {
  const sectionRef = useRef(null);

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        /* كشف سطري ناعم للنصوص العربية دون تكسير تشابك الحروف */
        gsap.from('.anatomy-line', {
          clipPath: 'inset(0 0 100% 0)',
          y: 26,
          opacity: 0,
          duration: 0.9,
          stagger: 0.14,
          ease: 'power3.out',
          clearProps: 'clipPath,transform',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        });

        /* إظهار خطوط الشبكة الهندسية حول الشعار تدريجياً */
        gsap.from('.blueprint-guide', {
          opacity: 0,
          scale: 0.96,
          transformOrigin: 'center center',
          duration: 0.9,
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.anatomy-blueprint',
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.blueprint-wordmark', {
          y: 20,
          opacity: 0,
          duration: 0.85,
          delay: 0.15,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.anatomy-blueprint',
            start: 'top 80%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="manifesto" ref={sectionRef} className="section anatomy-section">
      <div className="anatomy-grid">
        <div className="anatomy-copy">
          <span className="editorial-kicker anatomy-line">01 — الفلسفة وتشريح العلامة</span>
          <h2 className="anatomy-heading anatomy-line">
            حضور هندسي متّزن، ومساحات تنفس تحترم العين.
          </h2>
          <div className="anatomy-paragraphs">
            {manifesto.map((line, i) => (
              <p key={i} className="anatomy-paragraph anatomy-line">
                {line}
              </p>
            ))}
          </div>

          <div className="anatomy-rules anatomy-line">
            <div className="anatomy-rule-item">
              <span className="anatomy-rule-code brand-ltr">1X</span>
              <span>مساحة الأمان الدنيا تعادل ارتفاع النقطة وحرف t</span>
            </div>
            <div className="anatomy-rule-item">
              <span className="anatomy-rule-code brand-ltr">18.2:1</span>
              <span>أعلى تباين معتمد بين الكحلي والعاجي الدافئ</span>
            </div>
          </div>
        </div>

        <div className="anatomy-blueprint" aria-label="المخطط الهندسي ومساحة الأمان للشعار">
          <svg viewBox="0 0 640 400" className="blueprint-svg" role="img" aria-label={`تشريح شعار ${brandName}`}>
            {/* حدود مساحة الأمان */}
            <g className="blueprint-guide" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1">
              <rect x="44" y="44" width="552" height="312" rx="14" fill="none" strokeDasharray="5 6" />
              <line x1="112" y1="24" x2="112" y2="376" />
              <line x1="528" y1="24" x2="528" y2="376" />
              <line x1="24" y1="112" x2="616" y2="112" />
              <line x1="24" y1="288" x2="616" y2="288" />
            </g>

            {/* مربعات قياس وحدة الأمان (1X) */}
            <g className="blueprint-guide" fill="var(--color-electric)" fillOpacity="0.26" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1">
              <rect x="44" y="44" width="68" height="68" />
              <rect x="528" y="44" width="68" height="68" />
              <rect x="44" y="288" width="68" height="68" />
              <rect x="528" y="288" width="68" height="68" />
            </g>

            {/* تسميات القياسات */}
            <g className="blueprint-guide" fill="currentColor" fillOpacity="0.68" fontFamily="ui-monospace, Menlo, monospace" fontSize="13">
              <text x="78" y="83" textAnchor="middle">1X</text>
              <text x="562" y="83" textAnchor="middle">1X</text>
              <text x="320" y="34" textAnchor="middle" letterSpacing="3">CLEAR SPACE GRID</text>
              <text x="320" y="378" textAnchor="middle" letterSpacing="2">BASELINE &amp; PROPORTION RATIO</text>
            </g>

            {/* خط الأساس المركزي */}
            <line
              className="blueprint-guide"
              x1="112"
              y1="234"
              x2="528"
              y2="234"
              stroke="var(--color-electric)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />

            {/* الشعار النصي */}
            <text
              x="320"
              y="234"
              textAnchor="middle"
              fill="currentColor"
              className="blueprint-wordmark"
              fontFamily="'ITC Avant Garde Gothic Std', 'Century Gothic', Arial, sans-serif"
              fontSize="94"
              fontWeight="700"
              letterSpacing="-4"
            >
              {brandName}
            </text>
          </svg>
        </div>
      </div>
    </section>
  );
}
