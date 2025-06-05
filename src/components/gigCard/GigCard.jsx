import React, { useState, useEffect } from "react";
import PropTypes from "prop-types";
import "./GigCard.scss";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import { ShimmerPostItem } from "react-shimmer-effects";

const GigCard = ({ item }) => {
  const [isLoadingDelayed, setIsLoadingDelayed] = useState(true);
  const { isLoading, error, data } = useQuery({
    queryKey: [item.userId],
    queryFn: () =>
      newRequest.get(`/users/${item.userId}`).then((res) => res.data),
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoadingDelayed(false);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Link to={`/gig/${item._id}`} className="link" aria-label={`View gig: ${item.title}`}>
      {isLoadingDelayed ? (
        <ShimmerPostItem card title text cta imageWidth={300} imageHeight={210} />
      ) : isLoading ? (
        <ShimmerPostItem card title text cta imageWidth={300} imageHeight={210} />
      ) : error ? (
        <div className="gigCard">
          <p role="alert">Something went wrong loading this gig.</p>
        </div>
      ) : (
        <div className="gigCard">
          <img
            src={item.cover || "/img/default-gig.jpg"}
            alt={item.title ? `${item.title} cover` : "Gig cover"}
            loading="lazy"
            onError={e => { e.target.src = "/img/default-gig.jpg"; }}
          />
          <div className="info">
            <div className="user">
              <img
                src={data?.img || "/img/noavatar.jpg"}
                alt={data?.username ? `${data.username} avatar` : "User avatar"}
                loading="lazy"
                onError={e => { e.target.src = "/img/noavatar.jpg"; }}
              />
              <span>{data?.username || "Unknown User"}</span>
            </div>
            <p>{item.title}</p>
            <div className="star">
              <img src="/img/star.png" alt="Star rating" />
              <span>
                {!isNaN(item.totalStars / item.starNumber) && item.starNumber > 0
                  ? Math.round(item.totalStars / item.starNumber)
                  : "N/A"}
              </span>
            </div>
          </div>
          <div className="detail">
            <img src="/img/heart.png" alt="Favorite" />
            <div className="price">
              <span>STARTING AT</span>
              <h2>₹ {item.price}</h2>
            </div>
          </div>
        </div>
      )}
    </Link>
  );
};

GigCard.propTypes = {
  item: PropTypes.shape({
    _id: PropTypes.string.isRequired,
    userId: PropTypes.string.isRequired,
    cover: PropTypes.string,
    title: PropTypes.string,
    price: PropTypes.number,
    totalStars: PropTypes.number,
    starNumber: PropTypes.number,
  }).isRequired,
};

export default GigCard;
