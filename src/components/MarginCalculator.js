import React, { useState } from "react";

function formatCurrencyRD(value) {
    if (!Number.isFinite(value)) return "—";
    const isWhole = Math.abs(value - Math.round(value)) < 0.005;
    const formatted = Math.abs(value).toLocaleString("en-US", {
        minimumFractionDigits: isWhole ? 0 : 2,
        maximumFractionDigits: 2
    });
    return value < 0 ? `-RD$${formatted}` : `RD$${formatted}`;
}

function formatPercent(value) {
    if (!Number.isFinite(value)) return "—";
    const isWhole = Math.abs(value - Math.round(value)) < 0.005;
    return `${value.toLocaleString("en-US", {
        minimumFractionDigits: isWhole ? 0 : 2,
        maximumFractionDigits: 2
    })}%`;
}

const MarginCalculator = () => {
    const [costInput, setCostInput] = useState("800");
    const [priceInput, setPriceInput] = useState("1200");
    const [discountInput, setDiscountInput] = useState("0");
    const [includesItbis, setIncludesItbis] = useState(false);

    const cost = parseFloat(costInput);
    const rawPrice = parseFloat(priceInput);
    const discountPct = Math.min(Math.max(parseFloat(discountInput) || 0, 0), 100);

    const hasValidInputs = Number.isFinite(cost) && cost >= 0 && Number.isFinite(rawPrice) && rawPrice > 0;

    const discountedPrice = hasValidInputs ? rawPrice * (1 - discountPct / 100) : NaN;
    const netSellingPrice = hasValidInputs
        ? (includesItbis ? discountedPrice / 1.18 : discountedPrice)
        : NaN;
    const itbisAmount = hasValidInputs && includesItbis ? discountedPrice - netSellingPrice : 0;

    const grossProfit = hasValidInputs ? netSellingPrice - cost : NaN;
    const grossMargin = hasValidInputs && netSellingPrice > 0 ? (grossProfit / netSellingPrice) * 100 : NaN;
    const markup = hasValidInputs && cost > 0 ? (grossProfit / cost) * 100 : NaN;

    const isLoss = Number.isFinite(grossProfit) && grossProfit < 0;

    const handleResetExample = () => {
        setCostInput("800");
        setPriceInput("1200");
        setDiscountInput("0");
        setIncludesItbis(false);
    };

    return (
        <section
            aria-label="Calculadora de margen de ganancia"
            className="my-4 p-4 p-md-5 rounded-4 border border-primary border-opacity-25 bg-light shadow-sm"
        >
            <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-3">
                <div>
                    <span className="badge bg-primary bg-opacity-10 text-primary rounded-pill mb-2">
                        Herramienta gratuita · RD$
                    </span>
                    <h2 className="h4 fw-bold text-dark mb-0">
                        Calculadora de Margen de Ganancia
                    </h2>
                </div>
                <button
                    type="button"
                    onClick={handleResetExample}
                    className="btn btn-outline-secondary btn-sm rounded-pill px-3"
                >
                    <i className="bx bx-refresh me-1"></i>
                    Ver ejemplo
                </button>
            </div>

            <div className="row g-3 mb-4">
                <div className="col-md-6">
                    <label htmlFor="calc-cost" className="form-label fw-semibold text-dark small mb-1">
                        Costo del producto (RD$)
                    </label>
                    <div className="input-group">
                        <span className="input-group-text bg-white text-muted fw-semibold">RD$</span>
                        <input
                            id="calc-cost"
                            type="number"
                            min="0"
                            step="any"
                            className="form-control form-control-lg"
                            value={costInput}
                            onChange={(e) => setCostInput(e.target.value)}
                            placeholder="Ej. 800"
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <label htmlFor="calc-price" className="form-label fw-semibold text-dark small mb-1">
                        Precio de venta (RD$)
                    </label>
                    <div className="input-group">
                        <span className="input-group-text bg-white text-muted fw-semibold">RD$</span>
                        <input
                            id="calc-price"
                            type="number"
                            min="0"
                            step="any"
                            className="form-control form-control-lg"
                            value={priceInput}
                            onChange={(e) => setPriceInput(e.target.value)}
                            placeholder="Ej. 1200"
                        />
                    </div>
                </div>

                <div className="col-md-6">
                    <label htmlFor="calc-discount" className="form-label fw-semibold text-dark small mb-1">
                        Descuento aplicado (%) <span className="text-muted fw-normal">(opcional)</span>
                    </label>
                    <div className="input-group">
                        <input
                            id="calc-discount"
                            type="number"
                            min="0"
                            max="100"
                            step="any"
                            className="form-control"
                            value={discountInput}
                            onChange={(e) => setDiscountInput(e.target.value)}
                            placeholder="0"
                        />
                        <span className="input-group-text bg-white text-muted fw-semibold">%</span>
                    </div>
                </div>

                <div className="col-md-6 d-flex align-items-end">
                    <div className="form-check form-switch pb-2">
                        <input
                            id="calc-itbis"
                            className="form-check-input"
                            type="checkbox"
                            checked={includesItbis}
                            onChange={(e) => setIncludesItbis(e.target.checked)}
                        />
                        <label className="form-check-label text-dark small fw-semibold" htmlFor="calc-itbis">
                            El precio de venta incluye ITBIS (18%)
                        </label>
                    </div>
                </div>
            </div>

            {/* Results */}
            <div className="row g-3 mb-4">
                <div className="col-sm-4">
                    <div className="p-3 rounded-3 bg-white border h-100 text-center">
                        <div className="small text-muted mb-1">Ganancia bruta</div>
                        <div className={`h4 fw-bold mb-0 ${isLoss ? "text-danger" : "text-success"}`}>
                            {formatCurrencyRD(grossProfit)}
                        </div>
                    </div>
                </div>
                <div className="col-sm-4">
                    <div className="p-3 rounded-3 bg-white border border-primary border-opacity-25 h-100 text-center">
                        <div className="small text-muted mb-1">Margen bruto</div>
                        <div className={`h4 fw-bold mb-0 ${isLoss ? "text-danger" : "text-primary"}`}>
                            {formatPercent(grossMargin)}
                        </div>
                    </div>
                </div>
                <div className="col-sm-4">
                    <div className="p-3 rounded-3 bg-white border h-100 text-center">
                        <div className="small text-muted mb-1">Incremento sobre el costo</div>
                        <div className={`h4 fw-bold mb-0 ${isLoss ? "text-danger" : "text-dark"}`}>
                            {formatPercent(markup)}
                        </div>
                    </div>
                </div>
            </div>

            {(includesItbis || discountPct > 0) && hasValidInputs && (
                <div className="alert alert-light border small text-muted mb-4 py-2 px-3">
                    {discountPct > 0 && (
                        <span className="me-3">
                            <strong>Precio con descuento:</strong> {formatCurrencyRD(discountedPrice)}
                        </span>
                    )}
                    {includesItbis && (
                        <span>
                            <strong>Ingreso neto sin ITBIS:</strong> {formatCurrencyRD(netSellingPrice)} ·{" "}
                            <strong>ITBIS (18%):</strong> {formatCurrencyRD(itbisAmount)}
                        </span>
                    )}
                </div>
            )}

            {isLoss && (
                <div className="alert alert-danger small mb-4 py-2 px-3">
                    <i className="bx bx-error-circle me-1"></i>
                    Con estos valores estás vendiendo por debajo del costo y generando pérdida.
                </div>
            )}

            {/* CTA below result */}
            <div className="p-4 rounded-4 bg-white border border-primary border-opacity-25 d-flex flex-column flex-md-row align-items-md-center justify-content-between gap-3">
                <div>
                    <h3 className="h5 fw-bold text-dark mb-1">
                        ¿Tienes cientos de productos?
                    </h3>
                    <p className="small text-muted mb-0">
                        ProVenta calcula automáticamente el margen de ganancia de tus productos y te ayuda a controlar tu inventario.
                    </p>
                </div>
                <a
                    href="https://app.proventa.do/#/register"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-primary fw-semibold px-4 py-2 flex-shrink-0"
                >
                    Probar ProVenta gratis
                </a>
            </div>
        </section>
    );
};

export default MarginCalculator;
