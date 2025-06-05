import React from "react";
import PropTypes from "prop-types";
import "./ProjectCard.scss";

function ProjectCard({ card }) {
  return (
    <div className="projectCard">
      <img
        src={card.img || "/img/default-project.jpg"}
        alt={card.cat ? `${card.cat} project` : "Project"}
        onError={e => { e.target.src = "/img/default-project.jpg"; }}
        loading="lazy"
      />
      <div className="info">
        <img
          src={card.pp || "/img/noavatar.jpg"}
          alt={card.username ? `${card.username} profile` : "User profile"}
          onError={e => { e.target.src = "/img/noavatar.jpg"; }}
          loading="lazy"
        />
        <div className="texts">
          <h2>{card.cat || "Category"}</h2>
          <span>{card.username || "Unknown User"}</span>
        </div>
      </div>
    </div>
  );
}

ProjectCard.propTypes = {
  card: PropTypes.shape({
    img: PropTypes.string,
    pp: PropTypes.string,
    cat: PropTypes.string,
    username: PropTypes.string,
  }).isRequired,
};

export default ProjectCard;