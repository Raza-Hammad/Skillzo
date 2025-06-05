import { useQuery } from "@tanstack/react-query";
import React from "react";
import PropTypes from "prop-types";
import newRequest from "../../utils/newRequest";
import "./Review.scss";

const Review = ({ review }) => {
  const { isLoading, error, data } = useQuery({
    queryKey: [review.userId],
    queryFn: () =>
      newRequest.get(`/users/${review.userId}`).then((res) => res.data),
  });

  // Function to capitalize the first letter of a string
  const capitalizeFirstLetter = (str) => {
    if (!str || typeof str !== "string") return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
  };

  return (
    <div className="review">
      {isLoading ? (
        <span className="loading">Loading user...</span>
      ) : error ? (
        <span className="error" role="alert">Error loading user</span>
      ) : (
        <div className="user">
          <img
            className="pp"
            src={data?.img || "/img/noavatar.jpg"}
            alt={data?.username ? `${data.username} profile` : "User profile"}
            onError={e => { e.target.src = "/img/noavatar.jpg"; }}
            loading="lazy"
          />
          <div className="info">
            <span>{capitalizeFirstLetter(data?.username) || "Unknown User"}</span>
            <div className="country">
              <span>{capitalizeFirstLetter(data?.country) || "Unknown Country"}</span>
            </div>
          </div>
        </div>
      )}
      <div className="stars">
        {Array.from({ length: review.star }, (_, i) => (
          <img src="/img/star.png" alt="Star" key={i} />
        ))}
        <span>{review.star}</span>
      </div>
      <p>{review.desc}</p>
      <div className="helpful">
        <span>Helpful?</span>
        <img src="/img/like.png" alt="Like" />
        <span>Yes</span>
        <img src="/img/dislike.png" alt="Dislike" />
        <span>No</span>
      </div>
    </div>
  );
};

Review.propTypes = {
  review: PropTypes.shape({
    userId: PropTypes.string.isRequired,
    star: PropTypes.number.isRequired,
    desc: PropTypes.string.isRequired,
  }).isRequired,
};

export default Review;
