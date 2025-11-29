// src/App.jsx
import React, { useEffect, useState, useRef } from "react";

const RATES = {
  INDIVIDUAL: 2500,
  DOBLE: 4600,
  FAMILIAR: 5200,
};

const IVA_RATE = 0.19; // 19%

export default function App() {
  const [guests, setGuests] = useState(1);
  const [days, setDays] = useState(1);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  // Carousel state
  const images = [
    "public/piscina.jpg",
    "public/vista afuera.jpg",
    "public/vista adentro.jpg",


  ];
  const [index, setIndex] = useState(0);
  const intervalRef = useRef(null);

  useEffect(() => {
    startAutoRotate();
    return stopAutoRotate;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  function startAutoRotate() {
    stopAutoRotate();
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % images.length);
    }, 4000);
  }
  function stopAutoRotate() {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }

  function getRateForGuests(n) {
    if (n <= 1) return RATES.INDIVIDUAL;
    if (n === 2) return RATES.DOBLE;
    return RATES.FAMILIAR;
  }

  function getDiscountPercent(n) {
    if (n <= 1) return 0.05; // 5%
    if (n === 2) return 0.09; // 9%
    return 0.15; // 15%
  }

  function calculate(e) {
    e && e.preventDefault();
    setError("");
    const nGuests = Number(guests);
    const nDays = Number(days);
    if (!Number.isInteger(nGuests) || nGuests <= 0) return setError("Ingrese un número de huéspedes válido (entero positivo).");
    if (!Number.isInteger(nDays) || nDays <= 0) return setError("Ingrese una cantidad de días válida (entero positivo).");

    const rate = getRateForGuests(nGuests);
    const subtotal = rate * nDays;
    const iva = subtotal * IVA_RATE;
    const totalWithIva = subtotal + iva;
    const discountPercent = getDiscountPercent(nGuests);
    const discount = totalWithIva * discountPercent;
    const totalFinal = totalWithIva - discount;

    setResult({
      rate,
      subtotal,
      iva,
      totalWithIva,
      discountPercent,
      discount,
      totalFinal,
      nGuests,
      nDays,
    });
  }

  function handleReset() {
    setGuests(1);
    setDays(1);
    setResult(null);
    setError("");
  }

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav" role="navigation" aria-label="Main">
        <div className="nav-inner">
          <div className="brand">
            <div className="logo">WC</div>
            <div>
              <h1>Hotel WC</h1>
              <p className="muted">RESERVA</p>
            </div>
          </div>

          <div className="menu" role="menu" aria-label="Main menu">
            <a href="#">Inicio</a>
            <a href="#">Reservas</a>
            <a href="#">Contacto</a>
          </div>
        </div>
      </nav>

      {/* HERO + CAROUSEL */}
      <main className="container">
        <header className="hero" aria-labelledby="hero-title">
          <div>
            <h2 id="hero-title">RESERVA</h2>
            <p className="lead">Introduce la cantidad de huéspedes y la cantidad de días. El sistema aplicará la tarifa, el IVA (19%) y el descuento correspondiente sobre el cobro con IVA.</p>

            <div className="panel">
              <form className="form" onSubmit={calculate} aria-label="Calcular tarifa">
                <div className="field-row">
                  <div className="field">
                    <label>Número de huéspedes</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      aria-label="Número de huéspedes"
                    />
                  </div>

                  <div className="field">
                    <label>Días de estadía</label>
                    <input
                      type="number"
                      min="1"
                      step="1"
                      value={days}
                      onChange={(e) => setDays(e.target.value)}
                      aria-label="Días de estadía"
                    />
                  </div>
                </div>

                {error && <p className="error" role="alert">{error}</p>}

                <div className="actions">
                  <button type="submit" className="btn primary">Calcular</button>
                  <button type="button" onClick={handleReset} className="btn ghost">Reset</button>
                </div>
              </form>

              {result && (
                <div className="result" aria-live="polite">
                  <h3>Desglose</h3>
                  <div className="grid">
                    <div>Tarifa aplicada</div><div>${result.rate.toLocaleString()}</div>
                    <div>Días</div><div>{result.nDays}</div>
                    <div>Subtotal (tarifa × días)</div><div>${result.subtotal.toLocaleString()}</div>
                    <div>IVA ({Math.round(IVA_RATE * 100)}%)</div><div>${result.iva.toLocaleString(undefined, {maximumFractionDigits:2})}</div>
                    <div>Total con IVA</div><div>${result.totalWithIva.toLocaleString(undefined, {maximumFractionDigits:2})}</div>
                    <div>Descuento ({Math.round(result.discountPercent * 100)}%)</div><div>-${result.discount.toLocaleString(undefined, {maximumFractionDigits:2})}</div>
                    <div className="total">Total a cobrar</div><div className="total">${result.totalFinal.toLocaleString(undefined, {maximumFractionDigits:2})}</div>
                  </div>
                  <p className="hint">(Descuento aplicado sobre el cobro con IVA)</p>
                </div>
              )}
            </div>
          </div>

          {/* Right column */}
          <aside>
            <div
              className="card-visual"
              onMouseEnter={stopAutoRotate}
              onMouseLeave={startAutoRotate}
              aria-label="Galería de imágenes"
            >
              <img src={images[index]} alt="Imagen de habitación" />
              <button className="carousel-btn left" onClick={() => setIndex((i) => (i - 1 + images.length) % images.length)} aria-label="Anterior">◀</button>
              <button className="carousel-btn right" onClick={() => setIndex((i) => (i + 1) % images.length)} aria-label="Siguiente">▶</button>

              <div className="dots" role="tablist" aria-label="Seleccionar imagen">
                {images.map((_, i) => (
                  <button
                    key={i}
                    className={`dot ${i === index ? "active" : ""}`}
                    onClick={() => setIndex(i)}
                    aria-label={`Ir a la imagen ${i + 1}`}
                  />
                ))}
              </div>
            </div>

            <div className="rates">
              <strong>Tarifas</strong>
              <ul>
                <li>Individual: ${RATES.INDIVIDUAL.toLocaleString()}</li>
                <li>Doble: ${RATES.DOBLE.toLocaleString()}</li>
                <li>Familiar: ${RATES.FAMILIAR.toLocaleString()}</li>
              </ul>
            </div>
          </aside>
        </header>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="inner">
          <div>© {new Date().getFullYear()} Hotel WC. Todos los derechos reservados.</div>
          <div className="muted">Contacto: reservas@hotelwc.example | Tel: +57 300 000 0000</div>
        </div>
      </footer>
    </div>
  );
}
