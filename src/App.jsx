import { useState } from 'react';
import { brandConfig } from './config/brand.config';
import ContrastChecker from './sections/ContrastChecker';
// عند إضافة خلفية من React Bits، استوردها هنا:
// import Grainient from './components/bits/Grainient';

export default function App() {
  const [copiedHex, setCopiedHex] = useState(null);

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
      <div className="bg-layer" aria-hidden="true">
      </div>

      <div className="app-shell">
        <header className="navbar">
          <div className="container navbar-inner">
            <span className="brand-ltr" style={{ fontSize: '1.35rem', fontWeight: 700 }}>
              {brandConfig.name}
            </span>

            <nav aria-label="التنقل الرئيسي">
              <ul className="nav-links">
                <li><a href="#hero">الهوية</a></li>
                <li><a href="#colors">الألوان</a></li>
                <li><a href="#contrast">التباين</a></li>
                <li><a href="#typography">التايبوغرافي</a></li>
              </ul>
            </nav>
          </div>
        </header>

        <main className="container">
          <section id="hero" className="section">
            <img
              src={brandConfig.logoPath}
              alt={brandConfig.name}
              className="hero-logo"
              onError={(e) => { e.currentTarget.style.display = 'none'; }}
            />
            <h1 lang="en" className="brand-ltr" style={{ fontSize: 'clamp(2.5rem, 6vw, 4.5rem)', fontWeight: 700 }}>
              welcome to the club.
            </h1>
            <p style={{ color: 'var(--color-text-muted)', marginTop: '1rem', maxWidth: '56ch' }}>
              {brandConfig.taglineAr}
            </p>
          </section>

          <section id="colors" className="section">
            <h2 className="section-title">لوحة الألوان</h2>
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

          <ContrastChecker
            palette={brandConfig.palette}
            brandName={brandConfig.name}
          />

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
