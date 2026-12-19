import { useEffect, useMemo, useState } from 'react';
import { brandConfig } from './config/brand.config';
import ParticleRays from './components/bits/ParticleRays';
import LiquidDrag from './components/bits/LiquidDrag';
import ContrastChecker from './sections/ContrastChecker';

export default function App() {
  const [activeThemeIndex, setActiveThemeIndex] = useState(0);
  const [syncPageTheme, setSyncPageTheme] = useState(true);
  const [raysEnabled, setRaysEnabled] = useState(true);
  const [copiedHex, setCopiedHex] = useState(null);

  const themes = brandConfig.backgroundThemes;
  const activeTheme = themes[activeThemeIndex] || themes[0];
  const effectiveTheme = syncPageTheme ? activeTheme : themes[0];

  /* بناء مسارات الشرائح بـ BASE_URL لضمان عملها على GitHub Pages بدون أخطاء 404 */
  const liquidItems = useMemo(
    () =>
      themes.map(({ title, image, background, color, imageScale, alt }) => ({
        title,
        image: `${import.meta.env.BASE_URL}${image}`,
        background,
        color,
        imageScale,
        alt,
      })),
    [themes]
  );

  /* مزامنة ألوان الصفحة الكاملة مع الخلفية المختارة في LiquidDrag */
  useEffect(() => {
    const rootStyle = document.documentElement.style;
    Object.entries(effectiveTheme.vars).forEach(([key, value]) => {
      rootStyle.setProperty(key, value);
    });
  }, [effectiveTheme]);

  const handleCopyHex = async (hex) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1500);
    } catch {
      // تجاهل في حال عدم توفر إذن الحافظة
    }
  };

  return (
    <>
      {/* 1. خلفية Particle Rays الرسمية من React Bits — متزامنة مع ألوان the Club. */}
      {raysEnabled && (
        <div className="rays-bg-layer" aria-hidden="true">
          <ParticleRays
            color={effectiveTheme.rays.color}
            particleColor={effectiveTheme.rays.particleColor}
            intensity={effectiveTheme.rays.intensity}
            lightMode={effectiveTheme.rays.lightMode}
            spread={1.15}
            length={1.1}
            originX={0.5}
            angle={0}
            rayCount={12}
            particleCount={5500}
            particleSize={1}
            speed={0.75}
            sparkle={0.9}
            hoverRadius={0.16}
            rippleStrength={0.85}
            rippleSpeed={1}
            intro={true}
            introDuration={1.5}
          />
        </div>
      )}

      <div className="app-shell">
        <header className="navbar">
          <div className="container navbar-inner">
            <span className="brand-ltr" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
              {brandConfig.name}
            </span>

            <nav aria-label="التنقل الرئيسي">
              <ul className="nav-links">
                <li><a href="#hero">الخلفيات</a></li>
                <li><a href="#colors">الألوان</a></li>
                <li><a href="#contrast">التباين</a></li>
                <li><a href="#typography">التايبوغرافي</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="container">
          {/* 2. مسرح Liquid Drag الرسمي (100% verbatim) للتبديل بين خلفيات هوية the Club. */}
          <section id="hero" className="stage-section">
            <div className="stage-toolbar">
              <div className="stage-status">
                <span className="stage-badge">
                  <span
                    className="stage-dot"
                    style={{ backgroundColor: activeTheme.background }}
                  />
                  <span>الخلفية النشطة: {activeTheme.nameAr}</span>
                  <span className="brand-ltr" style={{ opacity: 0.78, fontSize: '0.8rem' }}>
                    ({activeTheme.background})
                  </span>
                </span>
                <span className="stage-hint">اسحب للتبديل أو انقر في الصفحة لإطلاق موجة الضوء</span>
              </div>

              <div className="stage-actions">
                <button
                  type="button"
                  className={`sync-toggle ${syncPageTheme ? 'is-on' : ''}`}
                  aria-pressed={syncPageTheme}
                  onClick={() => setSyncPageTheme((prev) => !prev)}
                >
                  {syncPageTheme ? 'مزامنة الصفحة: مفعّلة ✓' : 'مزامنة الصفحة: متوقفة'}
                </button>

                <button
                  type="button"
                  className={`sync-toggle ${raysEnabled ? 'is-on' : ''}`}
                  aria-pressed={raysEnabled}
                  onClick={() => setRaysEnabled((prev) => !prev)}
                >
                  {raysEnabled ? 'إضاءة الأشعة: مفعّلة ✦' : 'إضاءة الأشعة: متوقفة'}
                </button>
              </div>
            </div>

            <div className="liquid-stage-frame">
              <LiquidDrag
                className="liquid-stage-body"
                items={liquidItems}
                initialIndex={0}
                draggable={true}
                keyboard={true}
                showArrows={true}
                loop={true}
                rotateImages={false}
                duration={0.85}
                dragSensitivity={1}
                distortion={0.85}
                dispersion={0.35}
                shine={0.55}
                titleSize={0.95}
                imageSize={0.9}
                fontFamily="'TeX Gyre Adventor', 'Century Gothic', Arial, sans-serif"
                fontWeight={700}
                maxDpr={1.5}
                onIndexChange={setActiveThemeIndex}
                ariaLabel="معرض خلفيات the Club."
              />
            </div>
          </section>

          {/* لوحة الألوان */}
          <section id="colors" className="section">
            <h2 className="section-title">لوحة الألوان الأساسية</h2>
            <p className="section-lead">انقر على أي بطاقة لون لنسخ كود الـ HEX مباشرة.</p>
            <div className="palette-grid">
              {brandConfig.palette.map((color) => (
                <button
                  key={color.hex}
                  type="button"
                  className="swatch-card"
                  onClick={() => handleCopyHex(color.hex)}
                >
                  <div
                    className="swatch-preview"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div className="swatch-meta">
                    <strong>{color.name}</strong>
                    <span style={{ fontSize: '0.85rem', color: 'var(--color-text-muted)' }}>
                      {color.role}
                    </span>
                    <span className="swatch-hex">
                      {copiedHex === color.hex ? 'تم النسخ ✓' : color.hex}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </section>

          {/* فاحص التباين */}
          <ContrastChecker
            palette={brandConfig.palette}
            brandName={brandConfig.name}
          />

          {/* سلم المقاسات */}
          <section id="typography" className="section" style={{ borderBottom: 'none' }}>
            <h2 className="section-title">سلم المقاسات (Size Ladder)</h2>
            <div className="ladder-list brand-ltr">
              {brandConfig.sizeLadder.map((size) => (
                <div key={size} className="ladder-row">
                  <span className="ladder-size">{size}px</span>
                  <span className="ladder-sample" style={{ fontSize: `${size}px` }}>
                    {brandConfig.name}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
