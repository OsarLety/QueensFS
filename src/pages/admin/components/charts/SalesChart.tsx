import React, { useEffect, useRef } from "react";
import "./charts.css";

interface SalesChartProps {
  data?: number[];
  labels?: string[];
  height?: number;
}

const SalesChart: React.FC<SalesChartProps> = ({
  data = [420, 550, 680, 590, 720, 890, 950, 820, 1100, 1250, 980, 1450],
  labels = [
    "Ene",
    "Feb",
    "Mar",
    "Abr",
    "May",
    "Jun",
    "Jul",
    "Ago",
    "Sep",
    "Oct",
    "Nov",
    "Dic",
  ],
  height = 300,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const width = canvas.clientWidth;
    canvas.width = width;
    canvas.height = height;

    ctx.clearRect(0, 0, width, height);

    const maxValue = Math.max(...data) * 1.1;
    const padding = 40;
    const chartWidth = width - padding * 2;
    const chartHeight = height - padding * 2;
    const pointSpacing = chartWidth / (data.length - 1);

    // Líneas de grid
    ctx.beginPath();
    ctx.strokeStyle = "#f0f0f0";
    ctx.lineWidth = 1;

    for (let i = 0; i <= 5; i++) {
      const y = padding + (chartHeight / 5) * i;
      ctx.beginPath();
      ctx.moveTo(padding, y);
      ctx.lineTo(width - padding, y);
      ctx.stroke();
    }

    // Línea de ventas
    ctx.beginPath();
    ctx.strokeStyle = "#c2185b";
    ctx.lineWidth = 3;
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    data.forEach((value, index) => {
      const x = padding + index * pointSpacing;
      const y = padding + chartHeight - (value / maxValue) * chartHeight;

      if (index === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();

    // Puntos
    data.forEach((value, index) => {
      const x = padding + index * pointSpacing;
      const y = padding + chartHeight - (value / maxValue) * chartHeight;

      ctx.beginPath();
      ctx.arc(x, y, 4, 0, 2 * Math.PI);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.strokeStyle = "#c2185b";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Etiquetas
    ctx.font = "12px Inter, sans-serif";
    ctx.fillStyle = "#999";
    ctx.textAlign = "center";

    labels.forEach((label, index) => {
      const x = padding + index * pointSpacing;
      ctx.fillText(label, x, height - padding + 20);
    });

    // Valores (solo algunos para no saturar)
    data.forEach((value, index) => {
      if (index % 2 === 0 || index === data.length - 1) {
        const x = padding + index * pointSpacing;
        const y = padding + chartHeight - (value / maxValue) * chartHeight - 15;

        ctx.font = "bold 11px Inter, sans-serif";
        ctx.fillStyle = "#1e1e1e";
        ctx.fillText(`$${value}`, x, y);
      }
    });
  }, [data, labels, height]);

  return (
    <div className="chart-container">
      <canvas ref={canvasRef} style={{ width: "100%", height }} />
    </div>
  );
};

export default SalesChart;
