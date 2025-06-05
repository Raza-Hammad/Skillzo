import React from "react";
import "./Gig.scss";
import { Slider } from "infinite-react-carousel/lib";
import { Link, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import Reviews from "../../components/reviews/Reviews";

function Gig() {
  const { id } = useParams();

  const { isLoading, error, data } = useQuery({
    queryKey: ["gig", id],
    queryFn: () =>
      newRequest.get(`/gigs/single/${id}`).then((res) => res.data),
  });

  const userId = data?.userId;

  const {
    isLoading: isLoadingUser,
    error: errorUser,
    data: dataUser,
  } = useQuery({
    queryKey: ["user", userId],
    queryFn: () =>
      newRequest.get(`/users/${userId}`).then((res) => res.data),
    enabled: !!userId,
  });

  return (
    <div className="gig">
      {isLoading ? (
        <span className="loading">Loading gig...</span>
      ) : error ? (
        <span className="error" role="alert">Something went wrong!</span>
      ) : (
        <div className="container">
          <div className="left">
            <span className="breadcrumbs">
              Skillzo {">"} {data.cat || "Category"} {">"}
            </span>
            <h1>{data.title || "Untitled Gig"}</h1>
            {isLoadingUser ? (
              <span className="loading">Loading user...</span>
            ) : errorUser ? (
              <span className="error" role="alert">Something went wrong!</span>
            ) : (
              <div className="user">
                <img
                  className="pp"
                  src={dataUser?.img || "/img/noavatar.jpg"}
                  alt={dataUser?.username ? `${dataUser.username} profile` : "User profile"}
                  loading="lazy"
                  onError={e => { e.target.src = "/img/noavatar.jpg"; }}
                />
                <span>{dataUser?.username || "Unknown User"}</span>
                {!isNaN(data.totalStars / data.starNumber) && data.starNumber > 0 && (
                  <div className="stars">
                    {Array(Math.round(data.totalStars / data.starNumber))
                      .fill()
                      .map((_, i) => (
                        <img src="/img/star.png" alt="Star" key={i} />
                      ))}
                    <span>{Math.round(data.totalStars / data.starNumber)}</span>
                  </div>
                )}
              </div>
            )}
            <Slider slidesToShow={1} arrowsScroll={1} className="slider" aria-label="Gig images slider">
              {(data.images && data.images.length > 0) ? (
                data.images.map((img, idx) => (
                  <img key={img + idx} src={img} alt={`Gig image ${idx + 1}`} loading="lazy" />
                ))
              ) : (
                <img src="/img/default-gig.jpg" alt="Default gig" />
              )}
            </Slider>
            <h2>About This Gig</h2>
            <p>{data.desc || "No description provided."}</p>
            {isLoadingUser ? (
              <span className="loading">Loading seller info...</span>
            ) : errorUser ? (
              <span className="error" role="alert">Something went wrong!</span>
            ) : (
              <div className="seller">
                <h2>About The Seller</h2>
                <div className="user">
                  <img
                    src={dataUser?.img || "/img/noavatar.jpg"}
                    alt={dataUser?.username ? `${dataUser.username} profile` : "User profile"}
                    loading="lazy"
                    onError={e => { e.target.src = "/img/noavatar.jpg"; }}
                  />
                  <div className="info">
                    <span>{dataUser?.username || "Unknown User"}</span>
                    {!isNaN(data.totalStars / data.starNumber) && data.starNumber > 0 && (
                      <div className="stars">
                        {Array(Math.round(data.totalStars / data.starNumber))
                          .fill()
                          .map((_, i) => (
                            <img src="/img/star.png" alt="Star" key={i} />
                          ))}
                        <span>
                          {Math.round(data.totalStars / data.starNumber)}
                        </span>
                      </div>
                    )}
                    <button aria-label="Contact seller">Contact Me</button>
                  </div>
                </div>
                <div className="box">
                  <div className="items">
                    <div className="item">
                      <span className="title">From</span>
                      <span className="desc">{dataUser?.country || "Unknown"}</span>
                    </div>
                    <div className="item">
                      <span className="title">Member since</span>
                      <span className="desc">{dataUser?.createdAt ? new Date(dataUser.createdAt).toLocaleDateString() : "N/A"}</span>
                    </div>
                    <div className="item">
                      <span className="title">Avg. response time</span>
                      <span className="desc">4 hours</span>
                    </div>
                    <div className="item">
                      <span className="title">Last delivery</span>
                      <span className="desc">1 day</span>
                    </div>
                    <div className="item">
                      <span className="title">Languages</span>
                      <span className="desc">{dataUser?.languages?.join(", ") || "English"}</span>
                    </div>
                  </div>
                  <hr />
                  <p>{dataUser?.desc || "No seller description provided."}</p>
                </div>
              </div>
            )}
            <Reviews gigId={id} />
          </div>
          <div className="right">
            <div className="price">
              <h3>{data.shortTitle || "Service"}</h3>
              <h2>₹ {data.price || 0}</h2>
            </div>
            <p>{data.shortDesc || "No short description provided."}</p>
            <div className="details">
              <div className="item">
                <img src="/img/clock.png" alt="Delivery time" />
                <span>{data.deliveryDate || 1} Days Delivery</span>
              </div>
              <div className="item">
                <img src="/img/recycle.png" alt="Revisions" />
                <span>{data.revisionNumber || 0} Revisions</span>
              </div>
            </div>
            <div className="features">
              {(data.features && data.features.length > 0) ? (
                data.features.map((feature, idx) => (
                  <div className="item" key={feature + idx}>
                    <img src="/img/greencheck.png" alt="Included feature" />
                    <span>{feature}</span>
                  </div>
                ))
              ) : (
                <span>No features listed.</span>
              )}
            </div>
            <Link to={`/pay/${id}`}>
              <button aria-label="Continue to payment">Continue</button>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}

export default Gig;
