import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";
import "./CatCard.scss";

function CatCard({ card }) {
  return (
    <Link to={`/gigs?cat=${encodeURIComponent(card.title || "")}`}>
      <div className="catCard hoverable">
        <img
          src={card.img || "/default-cat.jpg"}
          alt={card.title ? `${card.title} category` : "Category"}
          loading="lazy"
        />
        <span className="desc">{card.desc}</span>
        <span className="title">{card.title}</span>
      </div>
    </Link>
  );
}

CatCard.propTypes = {
  card: PropTypes.shape({
    img: PropTypes.string,
    desc: PropTypes.string,
    title: PropTypes.string,
  }).isRequired,
};

export default CatCard;