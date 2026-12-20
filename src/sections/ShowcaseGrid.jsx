import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './ShowcaseGrid.css';

gsap.registerPlugin(ScrollTrigger);

export default function ShowcaseGrid({ items = [] }) {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(null);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  /* حركات الكشف المتتابع والـ Parallax الخفيف عبر GSAP ScrollTrigger */
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.from('.bento-head-reveal', {
          y: 24,
          opacity: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        });

        gsap.from('.bento-card', {
          y: 42,
          opacity: 0,
          scale: 0.97,
          duration: 0.85,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.bento-grid',
            start: 'top 82%',
            once: true,
          },
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    /* حركة Parallax خفيفة للصور على الشاشات الكبيرة فقط حفاظاً على سلاسة الهاتف */
    mm.add('(min-width: 900px) and (prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(() => {
        gsap.utils.toArray('.bento-card-media img').forEach((img) => {
          gsap.fromTo(
            img,
            { yPercent: -4, scale: 1.08 },
            {
              yPercent: 4,
              scale: 1.08,
              ease: 'none',
              scrollTrigger: {
                trigger: img.closest('.bento-card'),
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            }
          );
        });
      }, sectionRef);

      return () => ctx.revert();
    });

    return () => mm.revert();
  }, [items.length]);

  /* التحكم بنافذة Lightbox عبر لوحة المفاتيح ومنع تمرير الخلفية */
  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev + 1) % items.length);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, items.length]);

  if (!items.length) return null;

  const goPrev = () => setActiveIndex((prev) => (prev - 1 + items.length) % items.length);
  const goNext = () => setActiveIndex((prev) => (prev + 1) % items.length);

  return (
    <section id="showcase" ref={sectionRef} className="section">
      <div className="bento-header">
        <div>
          <span className="editorial-kicker bento-head-reveal">02 — معرض التطبيقات</span>
          <h2 className="section-title bento-head-reveal" style={{ marginBottom: '0.4rem' }}>
            الهوية في سياقها الحي
          </h2>
          <p className="bento-subtitle bento-head-reveal">
            انقر على أي تطبيق لاستعراضه بالحجم الكامل مع تفاصيل الخامة والألوان المعتمدة.
          </p>
        </div>
        <span className="bento-count bento-head-reveal brand-ltr">
          {String(items.length).padStart(2, '0')} WORKS
        </span>
      </div>

      <div className="bento-grid">
        {items.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            className={`bento-card bento-span-${item.span || 'normal'}`}
            onClick={() => setActiveIndex(idx)}
            aria-label={`عرض ${item.title} بالحجم الكامل`}
          >
            <div className="bento-card-media">
              <img
                src={`${import.meta.env.BASE_URL}${item.image}`}
                alt={item.title}
                loading="lazy"
              />
              <span className="bento-expand-pill" aria-hidden="true">
                معاينة ↗
              </span>
            </div>

            <div className="bento-card-body">
              <div className="bento-card-top">
                <span className="bento-category">{item.category}</span>
                <span className="bento-code brand-ltr">{item.code}</span>
              </div>
              <h3 className="bento-card-title">{item.title}</h3>
              <p className="bento-card-desc">{item.description}</p>
              <div className="bento-card-footer">
                <span className="bento-specs">{item.specs}</span>
                <div className="bento-dots" aria-hidden="true">
                  {item.colors?.map((hex) => (
                    <span key={hex} className="bento-dot" style={{ backgroundColor: hex }} />
                  ))}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* نافذة العرض المكبّر (Lightbox) */}
      {activeItem && (
        <div
          className="lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
        >
          <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-topbar">
              <div className="lightbox-meta-head">
                <span className="bento-code brand-ltr">
                  {activeItem.code} / {String(items.length).padStart(2, '0')}
                </span>
                <span className="bento-category">{activeItem.category}</span>
              </div>

              <div className="lightbox-controls">
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={goPrev}
                  aria-label="التطبيق السابق"
                >
                  →
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn"
                  onClick={goNext}
                  aria-label="التطبيق التالي"
                >
                  ←
                </button>
                <button
                  type="button"
                  className="lightbox-icon-btn lightbox-close"
                  onClick={() => setActiveIndex(null)}
                  aria-label="إغلاق المعاينة"
                >
                  ✕
                </button>
              </div>
            </div>

            <div className="lightbox-stage">
              <img
                src={`${import.meta.env.BASE_URL}${activeItem.image}`}
                alt={activeItem.title}
                className="lightbox-image"
              />
            </div>

            <div className="lightbox-footer">
              <div>
                <h3 className="lightbox-title">{activeItem.title}</h3>
                <p className="lightbox-desc">{activeItem.description}</p>
              </div>

              <div className="lightbox-specs-col">
                <span className="lightbox-specs-label">المواصفات الفنية</span>
                <span className="lightbox-specs-value">{activeItem.specs}</span>
                <div className="lightbox-color-pills brand-ltr">
                  {activeItem.colors?.map((hex) => (
                    <span key={hex} className="lightbox-color-pill">
                      <span className="bento-dot" style={{ backgroundColor: hex }} />
                      {hex}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
