import { useState, useMemo } from 'react';
import './ContrastChecker.css';

function normalizeHex(hex) {
  const clean = hex.replace('#', '').trim();
  if (/^[0-9a-fA-F]{3}$/.test(clean)) {
    return `#${clean.split('').map((c) => c + c).join('').toUpperCase()}`;
  }
  if (/^[0-9a-fA-F]{6}$/.test(clean)) {
    return `#${clean.toUpperCase()}`;
  }
  return null;
}

function getLuminance(hex) {
  const r = parseInt(hex.slice(1, 3), 16) / 255;
  const g = parseInt(hex.slice(3, 5), 16) / 255;
  const b = parseInt(hex.slice(5, 7), 16) / 255;

  const toLinear = (c) =>
    c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);

  return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
}

function getContrastRatio(hex1, hex2) {
  const l1 = getLuminance(hex1);
  const l2 = getLuminance(hex2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return (lighter + 0.05) / (darker + 0.05);
}

export default function ContrastChecker({
  palette = [],
  secondaryPalette = [],
  brandName = 'the Club.',
}) {
  const defaultBg = palette.find((c) => c.hex === '#04092F')?.hex || palette[0]?.hex || '#04092F';
  const defaultFg = palette.find((c) => c.hex === '#FCF1DF')?.hex || palette[2]?.hex || '#FCF1DF';

  const [bgInput, setBgInput] = useState(defaultBg);
  const [fgInput, setFgInput] = useState(defaultFg);

  const validBg = normalizeHex(bgInput) || defaultBg;
  const validFg = normalizeHex(fgInput) || defaultFg;

  const { ratio, checks } = useMemo(() => {
    const value = getContrastRatio(validBg, validFg);
    return {
      ratio: value,
      checks: [
        { label: 'AA نص عادي', threshold: '4.5:1', pass: value >= 4.5 },
        { label: 'AA نص كبير', threshold: '3.0:1', pass: value >= 3.0 },
        { label: 'AAA نص عادي', threshold: '7.0:1', pass: value >= 7.0 },
        { label: 'AAA نص كبير', threshold: '4.5:1', pass: value >= 4.5 },
      ],
    };
  }, [validBg, validFg]);

  const handleSwap = () => {
    setBgInput(validFg);
    setFgInput(validBg);
  };

  return (
    <section id="contrast" className="section">
      <div className="contrast-header">
        <div>
          <span className="editorial-kicker">04 — اختبار القراءة</span>
          <h2 className="section-title" style={{ marginBottom: '0.35rem' }}>
            فاحص التباين الفوري (WCAG)
          </h2>
          <p className="contrast-subtitle">
            اختبر التباين بين الألوان الأساسية المعتمدة أو الألوان الثانوية المقترحة قبل اعتمادها.
          </p>
        </div>

        <button type="button" className="contrast-swap-btn" onClick={handleSwap}>
          عكس الألوان ⇄
        </button>
      </div>

      <div className="contrast-layout">
        <div className="contrast-controls">
          {/* اختيار لون الخلفية */}
          <div className="contrast-picker-box">
            <label className="contrast-label" htmlFor="bg-hex-input">
              لون الخلفية
            </label>
            <div className="contrast-input-row">
              <input
                type="color"
                aria-label="اختيار لون الخلفية"
                className="contrast-color-native"
                value={validBg}
                onChange={(e) => setBgInput(e.target.value.toUpperCase())}
              />
              <input
                id="bg-hex-input"
                type="text"
                className="contrast-hex-input"
                value={bgInput}
                onChange={(e) => setBgInput(e.target.value)}
                maxLength={7}
                spellCheck={false}
              />
            </div>

            <div className="contrast-swatches">
              {palette.map((item) => (
                <button
                  key={`bg-${item.hex}`}
                  type="button"
                  title={`${item.name} (${item.hex})`}
                  className={`contrast-chip ${validBg === normalizeHex(item.hex) ? 'is-active' : ''}`}
                  onClick={() => setBgInput(item.hex)}
                >
                  <span className="contrast-dot" style={{ backgroundColor: item.hex }} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            {secondaryPalette.length > 0 && (
              <>
                <span className="contrast-group-label">ثانوية مقترحة:</span>
                <div className="contrast-swatches">
                  {secondaryPalette.map((item) => (
                    <button
                      key={`bg-sec-${item.hex}`}
                      type="button"
                      title={`${item.name} (${item.hex})`}
                      className={`contrast-chip ${validBg === normalizeHex(item.hex) ? 'is-active' : ''}`}
                      onClick={() => setBgInput(item.hex)}
                    >
                      <span className="contrast-dot" style={{ backgroundColor: item.hex }} />
                      <span className="brand-ltr">{item.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* اختيار لون النص */}
          <div className="contrast-picker-box">
            <label className="contrast-label" htmlFor="fg-hex-input">
              لون النص / الشعار
            </label>
            <div className="contrast-input-row">
              <input
                type="color"
                aria-label="اختيار لون النص"
                className="contrast-color-native"
                value={validFg}
                onChange={(e) => setFgInput(e.target.value.toUpperCase())}
              />
              <input
                id="fg-hex-input"
                type="text"
                className="contrast-hex-input"
                value={fgInput}
                onChange={(e) => setFgInput(e.target.value)}
                maxLength={7}
                spellCheck={false}
              />
            </div>

            <div className="contrast-swatches">
              {palette.map((item) => (
                <button
                  key={`fg-${item.hex}`}
                  type="button"
                  title={`${item.name} (${item.hex})`}
                  className={`contrast-chip ${validFg === normalizeHex(item.hex) ? 'is-active' : ''}`}
                  onClick={() => setFgInput(item.hex)}
                >
                  <span className="contrast-dot" style={{ backgroundColor: item.hex }} />
                  <span>{item.name}</span>
                </button>
              ))}
            </div>

            {secondaryPalette.length > 0 && (
              <>
                <span className="contrast-group-label">ثانوية مقترحة:</span>
                <div className="contrast-swatches">
                  {secondaryPalette.map((item) => (
                    <button
                      key={`fg-sec-${item.hex}`}
                      type="button"
                      title={`${item.name} (${item.hex})`}
                      className={`contrast-chip ${validFg === normalizeHex(item.hex) ? 'is-active' : ''}`}
                      onClick={() => setFgInput(item.hex)}
                    >
                      <span className="contrast-dot" style={{ backgroundColor: item.hex }} />
                      <span className="brand-ltr">{item.name}</span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>

        <div className="contrast-result-col">
          <div
            className="contrast-preview"
            style={{ backgroundColor: validBg, color: validFg }}
          >
            <span className="contrast-preview-brand brand-ltr">{brandName}</span>
            <p className="contrast-preview-large">
              عنوان عريض لاختبار التباين الكبير (24px)
            </p>
            <p className="contrast-preview-body">
              هذا نص عادي بحجم 16px للتحقق من وضوح القراءة المريحة في الفقرات الطويلة وواجهات المستخدم.
            </p>
          </div>

          <div className="contrast-metrics">
            <div className="contrast-ratio-box">
              <span className="contrast-ratio-label">نسبة التباين</span>
              <strong className="contrast-ratio-value">
                {ratio.toFixed(2)} : 1
              </strong>
            </div>

            <div className="contrast-badges">
              {checks.map((item) => (
                <div
                  key={item.label}
                  className={`contrast-badge ${item.pass ? 'is-pass' : 'is-fail'}`}
                >
                  <span className="contrast-badge-title">{item.label}</span>
                  <span className="contrast-badge-status">
                    {item.pass ? 'ناجح ✓' : 'راسب ✕'} ({item.threshold})
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
