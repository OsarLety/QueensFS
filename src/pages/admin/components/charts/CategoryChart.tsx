import React, { useEffect, useRef } from "react";
import "./charts.css";

interface CategoryChartProps {
  data?: { category: string; value: number; color?: string }[];
  height?: number;
}

const CategoryChart: React.FC<CategoryChartProps> = ({
  data = [
    { category: "Vestidos", value: 35, color: "#c2185b" },
    { category: "Zapatos", value: 28, color: "#e91e63" },
    { category: "Accesorios", value: 20, color: "#f06292" },
    { category: "Bolsos", value: 12, color: "#f48fb1" },
    { category: "Otros", value: 5, color: "#f8bbd0" },
  ],
  height = 300,
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Configurar dimensiones
    const width = canvas.clientWidth;
    canvas.width = width;
    canvas.height = height;

    // Limpiar canvas
    ctx.clearRect(0, 0, width, height);

    // Calcular total
    const total = data.reduce((sum, item) => sum + item.value, 0);

    // Configurar centro y radio
    const centerX = width / 2;
    const centerY = height / 2;
    const radius = Math.min(centerX, centerY) - 40;

    // Dibujar donut chart
    let startAngle = -Math.PI / 2;

    // Colores por defecto si no se proporcionan
    const defaultColors = [
      "#c2185b",
      "#e91e63",
      "#f06292",
      "#f48fb1",
      "#f8bbd0",
      "#ffcdd2",
    ];

    data.forEach((item, index) => {
      const sliceAngle = (item.value / total) * (Math.PI * 2);
      const endAngle = startAngle + sliceAngle;

      // Usar color proporcionado o color por defecto
      const color = item.color || defaultColors[index % defaultColors.length];

      // Dibujar slice
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.closePath();

      ctx.fillStyle = color;
      ctx.fill();

      // Borde blanco
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, startAngle, endAngle);
      ctx.lineTo(centerX, centerY);
      ctx.stroke();

      // Calcular posición para etiqueta (solo si el porcentaje es mayor al 5%)
      if (item.value / total > 0.05) {
        const labelAngle = startAngle + sliceAngle / 2;
        const labelRadius = radius * 0.7;
        const labelX = centerX + Math.cos(labelAngle) * labelRadius;
        const labelY = centerY + Math.sin(labelAngle) * labelRadius;

        ctx.font = "bold 12px Inter, sans-serif";
        ctx.fillStyle = "#ffffff";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(`${Math.round(item.value)}%`, labelX, labelY);
      }

      startAngle = endAngle;
    });

    // Círculo interior para efecto donut
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.6, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.strokeStyle = "#f0f0f0";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Leyenda
    const legendX = 20;
    const legendY = height - 120;

    data.forEach((item, index) => {
      const y = legendY + index * 25;

      // Usar color proporcionado o color por defecto
      const color = item.color || defaultColors[index % defaultColors.length];

      ctx.fillStyle = color;
      ctx.fillRect(legendX, y, 12, 12);

      ctx.font = "12px Inter, sans-serif";
      ctx.fillStyle = "#666";
      ctx.textAlign = "left";
      ctx.fillText(`${item.category} (${item.value}%)`, legendX + 20, y + 10);
    });
  }, [data, height]);

  return (
    <div className="chart-container">
      <canvas ref={canvasRef} style={{ width: "100%", height }} />
    </div>
  );
};

export default CategoryChart;
