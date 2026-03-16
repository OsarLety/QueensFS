import React from "react";
import { IcStarFilled, IcStar } from "./Icons";

interface Review {
  author: string;
  rating: number;
  text: string;
  date: string;
}

const REVIEWS: Review[] = [
  {
    author: "María G.",
    rating: 5,
    text: "Excelente producto, calidad increíble.",
    date: "Marzo 2026",
  },
  {
    author: "Carlos R.",
    rating: 4,
    text: "Muy buena calidad, llegó rápido.",
    date: "Febrero 2026",
  },
];

const StarRating: React.FC<{ rating: number }> = ({ rating }) => (
  <div style={{ display: "flex", gap: "2px" }}>
    {[1, 2, 3, 4, 5].map((i) =>
      i <= rating ? (
        <IcStarFilled key={i} size={14} strokeWidth={1.4} />
      ) : (
        <IcStar key={i} size={14} strokeWidth={1.4} />
      )
    )}
  </div>
);

const Reviews: React.FC = () => {
  return (
    <div className="reviews">
      <h3>Opiniones de clientes</h3>
      {REVIEWS.map((r, i) => (
        <div key={i} className="review">
          <StarRating rating={r.rating} />
          <p className="review-text">{r.text}</p>
          <span className="review-meta">
            {r.author} · {r.date}
          </span>
        </div>
      ))}
    </div>
  );
};

export default Reviews;
