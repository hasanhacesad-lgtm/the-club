import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ColorSystem.css';

gsap.registerPlugin(ScrollTrigger);

function getInkForHex(hex) {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  const yiq = (r * 299 + g * 587 + b * 114) / 1000;
  return yiq >= 152 ? '#04092F' : '#FCF1DF';
}

export default function ColorSystem({
  primary = [],
  scales = [],
  secondary = [],
  rules = [],
  brandName = 'the Club.',
}) {
  const sectionRef = useRef(null);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (value, key = value) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1400);
    } catch {
      // تجاهل في حال عدم توفر إذن الحافظة
    }
  };

  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.cs-primary-card', {
          y: 30,
          opacity: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.cs-primary-grid',
            start: 'top 82%',
            once: true,
          },
        });

        gsap.from('.cs-scale-block', {
          y: 26,
          opacity: 0,
          duration: 0.7,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.cs-scales-wrap',
            start: 'top 84%',
            once: true,
          },
        });

        gsap.from('.cs-secondary-card', {
          y: 20,
          opacity: 0,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.cs-secondary-grid',
            start: 'top 85%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, []);

  return (
    <section id="colors" ref={sectionRef} className="section">
      {/* 1. الألوان الرئيسية المعتمدة */}
      <div className="cs-header">
        <div>
          <span className="editorial-kicker">03 — نظام الألوان</span>
          <h2 className="section-title" style={{ marginBottom: '0.4rem' }}>
            الألوان الرئيسية المعتمدة
          </h2>
          <p className="cs-subtitle">
            ثلاثة ألوان أساسية معتمدة نهائياً؛ انقر على أي لون أو درجة لنسخ كود الـ HEX مباشرة.
          </p>
        </div>
        <span className="cs-status-pill is-approved">معتمد نهائياً</span>
      </div>

      <div className="cs-primary-grid">
        {primary.map((color) => {
          const ink = getInkForHex(color.hex);
          return (
            <button
              key={color.hex}
              type="button"
              className="cs-primary-card"
              onClick={() => handleCopy(color.hex, `p-${color.hex}`)}
            >
              <div
                className="cs-primary-preview"
                style={{ backgroundColor: color.hex, color: ink }}
              >
                <span className="cs-solid-circle" style={{ backgroundColor: ink }} aria-hidden="true" />
                <div className="cs-preview-labels brand-ltr">
                  <span className="cs-preview-en">{color.enName}</span>
                  <span className="cs-preview-step">{color.step}</span>
                </div>
              </div>

              <div className="cs-primary-meta">
                <div className="cs-meta-top">
                  <strong>{color.name}</strong>
                  <span className="cs-hex brand-ltr">
                    {copiedKey === `p-${color.hex}` ? 'تم النسخ ✓' : color.hex}
                  </span>
                </div>
                <span className="cs-role">{color.role}</span>
                <span className="cs-rgb brand-ltr">RGB({color.rgb})</span>
              </div>
            </button>
          );
        })}
      </div>

      {/* 2. السلالم اللونية (9 درجات لكل لون) */}
      <div className="cs-subsection">
        <div className="cs-subhead">
          <div>
            <h3 className="cs-subtitle-heading">السلالم اللونية المقترحة (100 — 900)</h3>
            <p className="cs-subdesc">
              تسع درجات لكل لون مرتبة من الأفتح إلى الأغمق. الدرجة المميزة بنقطة هي الأساس المعتمد نهائياً.
            </p>
          </div>
          <span className="cs-status-pill">مقترح</span>
        </div>

        <div className="cs-scales-wrap">
          {scales.map((scale) => (
            <div key={scale.id} className="cs-scale-block">
              <div className="cs-scale-head">
                <strong>{scale.nameAr}</strong>
                <span className="cs-scale-token brand-ltr">{scale.tokenPrefix}-*</span>
              </div>

              <div className="cs-scale-strip brand-ltr">
                {scale.steps.map((item) => {
                  const ink = getInkForHex(item.hex);
                  const key = `${scale.id}-${item.step}`;
                  const isCopied = copiedKey === key;
                  return (
                    <button
                      key={item.step}
                      type="button"
                      className={`cs-step-cell ${item.approved ? 'is-base' : ''}`}
                      style={{ backgroundColor: item.hex, color: ink }}
                      title={`${scale.enName} ${item.step} — ${item.hex} · RGB(${item.rgb})`}
                      onClick={() => handleCopy(item.hex, key)}
                    >
                      <span className="cs-step-num">
                        {item.step}
                        {item.approved && <span className="cs-base-dot" title="أساسي معتمد" />}
                      </span>
                      <span className="cs-step-hex">{isCopied ? '✓' : item.hex}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. الألوان الثانوية المقترحة */}
      <div className="cs-subsection">
        <div className="cs-subhead">
          <div>
            <h3 className="cs-subtitle-heading">الألوان الثانوية المقترحة</h3>
            <p className="cs-subdesc">
              ألوان مساعدة قيد الدراسة والاستكشاف للتمييز والتطبيقات الفرعية — غير معتمدة نهائياً.
            </p>
          </div>
          <span className="cs-status-pill">غير معتمد نهائياً</span>
        </div>

        <div className="cs-secondary-grid">
          {secondary.map((item) => {
            const ink = getInkForHex(item.hex);
            const key = `sec-${item.hex}`;
            return (
              <button
                key={item.hex}
                type="button"
                className="cs-secondary-card"
                onClick={() => handleCopy(item.hex, key)}
              >
                <div className="cs-secondary-swatch" style={{ backgroundColor: item.hex, color: ink }}>
                  <span className="cs-secondary-circle" style={{ backgroundColor: ink }} aria-hidden="true" />
                </div>
                <div className="cs-secondary-meta brand-ltr">
                  <strong className="cs-secondary-name">{item.name}</strong>
                  <span className="cs-secondary-hex">
                    {copiedKey === key ? 'Copied ✓' : item.hex}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 4. قواعد الاستخدام + معاينة الباترن الوظيفي والزخرفي والدائرة المصمتة */}
      <div className="cs-subsection">
        <h3 className="cs-subtitle-heading" style={{ marginBottom: '1rem' }}>
          قواعد الاستخدام والباترن البصري
        </h3>

        <div className="cs-rules-layout">
          <ul className="cs-rules-list">
            {rules.map((rule, idx) => (
              <li key={idx} className="cs-rule-row">
                <span className="cs-rule-bullet" aria-hidden="true" />
                <span>{rule}</span>
              </li>
            ))}
          </ul>

          <div className="cs-patterns-grid">
            {/* الباترن الزخرفي: الألوان الثلاثة + الدائرة المصمتة */}
            <div className="cs-pattern-card cs-pattern-decorative">
              <div className="cs-pattern-canvas" aria-hidden="true">
                <span className="cs-p-circle c1" />
                <span className="cs-p-circle c2" />
                <span className="cs-p-circle c3" />
                <span className="cs-p-circle c4" />
              </div>
              <div className="cs-pattern-caption">
                <strong>الباترن الزخرفي</strong>
                <span>الألوان الرئيسية الثلاثة مع الدائرة المصمتة</span>
              </div>
            </div>

            {/* الباترن الوظيفي: أزرق كهربائي + كحلي مع نص عاجي */}
            <div className="cs-pattern-card cs-pattern-functional">
              <div className="cs-pattern-canvas cs-func-canvas">
                <span className="cs-func-circle" aria-hidden="true" />
                <span className="cs-func-text brand-ltr">{brandName}</span>
              </div>
              <div className="cs-pattern-caption">
                <strong>الباترن الوظيفي المقترح</strong>
                <span>أزرق كهربائي وكحلي، مع تخصيص العاجي للنصوص</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
