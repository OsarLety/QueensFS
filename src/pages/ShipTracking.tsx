import React, { useState } from "react";
import {
  IcPackage,
  IcTruck,
  IcCheckCircle,
  IcMapPin,
  IcClock,
  IcSearch,
  IcArrowRight,
  IcCheck,
  IcInfo,
} from "../components/Icons";
import "./ShipTracking.css";

interface TrackStep {
  status: string;
  date: string;
  time: string;
  location: string;
  done: boolean;
  active: boolean;
}

interface TrackResult {
  orderId: string;
  status: "processing" | "shipped" | "transit" | "delivered";
  eta: string;
  carrier: string;
  trackingCode: string;
  origin: string;
  destination: string;
  steps: TrackStep[];
}

const MOCK_TRACKS: Record<string, TrackResult> = {
  "ORD-2847": {
    orderId: "ORD-2847",
    status: "transit",
    eta: "15 Mar 2026",
    carrier: "DHL Express",
    trackingCode: "ES847291003GQ",
    origin: "Guangzhou, China",
    destination: "Malabo, Guinea Ecuatorial",
    steps: [
      {
        status: "Pedido confirmado",
        date: "08 Mar 2026",
        time: "10:24",
        location: "Madrid, España",
        done: true,
        active: false,
      },
      {
        status: "Preparando envío",
        date: "09 Mar 2026",
        time: "14:05",
        location: "Madrid, España",
        done: true,
        active: false,
      },
      {
        status: "Recogido por transportista",
        date: "10 Mar 2026",
        time: "08:30",
        location: "Madrid, España",
        done: true,
        active: false,
      },
      {
        status: "En tránsito internacional",
        date: "11 Mar 2026",
        time: "22:10",
        location: "Hub DHL — Madrid",
        done: true,
        active: false,
      },
      {
        status: "En aduana",
        date: "13 Mar 2026",
        time: "06:45",
        location: "Douala, Camerún",
        done: true,
        active: true,
      },
      {
        status: "En reparto local",
        date: "—",
        time: "—",
        location: "Malabo, Guinea Ecuatorial",
        done: false,
        active: false,
      },
      {
        status: "Entregado",
        date: "—",
        time: "—",
        location: "Malabo, Guinea Ecuatorial",
        done: false,
        active: false,
      },
    ],
  },
  "ORD-2651": {
    orderId: "ORD-2651",
    status: "delivered",
    eta: "24 Feb 2026",
    carrier: "Correos Express",
    trackingCode: "CE921004GQ",
    origin: "Barcelona, España",
    destination: "Bata, Guinea Ecuatorial",
    steps: [
      {
        status: "Pedido confirmado",
        date: "18 Feb 2026",
        time: "15:00",
        location: "Barcelona, España",
        done: true,
        active: false,
      },
      {
        status: "Preparando envío",
        date: "19 Feb 2026",
        time: "09:12",
        location: "Barcelona, España",
        done: true,
        active: false,
      },
      {
        status: "Recogido por transportista",
        date: "19 Feb 2026",
        time: "16:30",
        location: "Barcelona, España",
        done: true,
        active: false,
      },
      {
        status: "En tránsito internacional",
        date: "20 Feb 2026",
        time: "23:00",
        location: "Hub Correos — Madrid",
        done: true,
        active: false,
      },
      {
        status: "En aduana",
        date: "22 Feb 2026",
        time: "11:20",
        location: "Malabo, Guinea Ecuatorial",
        done: true,
        active: false,
      },
      {
        status: "En reparto local",
        date: "23 Feb 2026",
        time: "08:00",
        location: "Bata, Guinea Ecuatorial",
        done: true,
        active: false,
      },
      {
        status: "Entregado",
        date: "23 Feb 2026",
        time: "14:35",
        location: "Bata, Guinea Ecuatorial",
        done: true,
        active: true,
      },
    ],
  },
};

const STATUS_LABEL: Record<string, string> = {
  processing: "Procesando",
  shipped: "Enviado",
  transit: "En tránsito",
  delivered: "Entregado",
};

const STATUS_COLOR: Record<string, string> = {
  processing: "warning",
  shipped: "info",
  transit: "info",
  delivered: "success",
};

export default function ShipTracking() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState<TrackResult | null>(null);
  const [notFound, setNotFound] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleTrack = (e: React.FormEvent) => {
    e.preventDefault();
    const key = input.trim().toUpperCase();
    setSearched(true);
    if (MOCK_TRACKS[key]) {
      setResult(MOCK_TRACKS[key]);
      setNotFound(false);
    } else {
      setResult(null);
      setNotFound(true);
    }
  };

  const doneCount = result ? result.steps.filter((s) => s.done).length : 0;
  const progressPct = result
    ? Math.round((doneCount / result.steps.length) * 100)
    : 0;

  return (
    <div className="track-page">
      <div className="track-inner">
        {/* Header */}
        <div className="track-header">
          <span className="track-eyebrow">Seguimiento</span>
          <h1 className="track-title">Estado de tu Pedido</h1>
          <p className="track-sub">
            Introduce tu número de pedido o código de seguimiento
          </p>
        </div>

        {/* Search Form */}
        <form onSubmit={handleTrack} className="track-form">
          <div className="track-input-wrap">
            <IcSearch size={17} strokeWidth={1.7} />
            <input
              className="track-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="ej. ORD-2847 o ES847291003GQ"
            />
          </div>
          <button type="submit" className="track-btn">
            Rastrear <IcArrowRight size={14} />
          </button>
        </form>

        {/* Demo hint */}
        <p className="track-hint">
          <IcInfo size={13} /> Prueba con: <strong>ORD-2847</strong> (en
          tránsito) o <strong>ORD-2651</strong> (entregado)
        </p>

        {/* Not Found */}
        {notFound && (
          <div className="track-notfound">
            <IcPackage size={36} strokeWidth={1.2} />
            <h3>No encontrado</h3>
            <p>
              Verifica el número de pedido o código de seguimiento e inténtalo
              de nuevo.
            </p>
          </div>
        )}

        {/* Result */}
        {result && (
          <div className="track-result">
            {/* Status Banner */}
            <div
              className={`track-status-banner ${STATUS_COLOR[result.status]}`}
            >
              <div className="track-status-left">
                <span
                  className={`track-status-badge ${
                    STATUS_COLOR[result.status]
                  }`}
                >
                  {STATUS_LABEL[result.status]}
                </span>
                <span className="track-order-id">{result.orderId}</span>
              </div>
              {result.status !== "delivered" && (
                <div className="track-eta">
                  <p className="track-eta-label">Entrega estimada</p>
                  <p className="track-eta-date">{result.eta}</p>
                </div>
              )}
            </div>

            {/* Meta Row */}
            <div className="track-meta">
              <div className="track-meta-item">
                <IcTruck size={16} strokeWidth={1.5} />
                <div>
                  <p className="track-meta-label">Transportista</p>
                  <p className="track-meta-val">{result.carrier}</p>
                </div>
              </div>
              <div className="track-meta-item">
                <IcPackage size={16} strokeWidth={1.5} />
                <div>
                  <p className="track-meta-label">Código de seguimiento</p>
                  <p className="track-meta-val mono">{result.trackingCode}</p>
                </div>
              </div>
              <div className="track-meta-item">
                <IcMapPin size={16} strokeWidth={1.5} />
                <div>
                  <p className="track-meta-label">Origen → Destino</p>
                  <p className="track-meta-val">
                    {result.origin} → {result.destination}
                  </p>
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="track-progress-wrap">
              <div className="track-progress-bar">
                <div
                  className="track-progress-fill"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
              <p className="track-progress-label">
                {doneCount} de {result.steps.length} etapas completadas
              </p>
            </div>

            {/* Timeline */}
            <div className="track-timeline">
              {result.steps.map((step, i) => (
                <div
                  key={i}
                  className={`track-step${step.active ? " active" : ""}${
                    step.done ? " done" : ""
                  }`}
                >
                  <div className="track-step-left">
                    <div className="track-step-dot">
                      {step.done && !step.active && <IcCheck size={10} />}
                      {step.active && <div className="track-dot-pulse" />}
                    </div>
                    {i < result.steps.length - 1 && (
                      <div
                        className={`track-step-line${step.done ? " done" : ""}`}
                      />
                    )}
                  </div>
                  <div className="track-step-body">
                    <div className="track-step-header">
                      <h4 className="track-step-status">{step.status}</h4>
                      {step.done && (
                        <span className="track-step-time">
                          <IcClock size={11} /> {step.date} · {step.time}
                        </span>
                      )}
                    </div>
                    <p className="track-step-location">
                      <IcMapPin size={11} /> {step.location}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* No search yet — tips */}
        {!searched && (
          <div className="track-tips">
            <h3 className="track-tips-title">¿Cómo rastrear tu pedido?</h3>
            <div className="track-tips-grid">
              {[
                {
                  icon: <IcPackage size={22} strokeWidth={1.4} />,
                  title: "Número de pedido",
                  desc: "Encuéntralo en el email de confirmación o en tu perfil → Mis Pedidos.",
                },
                {
                  icon: <IcTruck size={22} strokeWidth={1.4} />,
                  title: "Código de envío",
                  desc: "Te lo enviamos por SMS y email cuando el paquete salga de nuestro almacén.",
                },
                {
                  icon: <IcClock size={22} strokeWidth={1.4} />,
                  title: "Tiempo de entrega",
                  desc: "En Guinea Ecuatorial: 7–14 días hábiles desde la confirmación del pedido.",
                },
              ].map((tip, i) => (
                <div key={i} className="track-tip-card">
                  <div className="track-tip-icon">{tip.icon}</div>
                  <h4>{tip.title}</h4>
                  <p>{tip.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
