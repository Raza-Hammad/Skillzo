import React from "react";
import PropTypes from "prop-types";
import "./Slide.scss";
import Slider from "infinite-react-carousel";

const Slide = ({ children, slidesToShow = 3, arrowsScroll = 1 }) => {
  return (
    <div className="slide">
      <div className="container">
        <Slider
          slidesToShow={slidesToShow}
          arrowsScroll={arrowsScroll}
          aria-label="Content slider"
        >
          {React.Children.count(children) > 0 ? children : <div>No content available.</div>}
        </Slider>
      </div>
    </div>
  );
};

Slide.propTypes = {
  children: PropTypes.node,
  slidesToShow: PropTypes.number,
  arrowsScroll: PropTypes.number,
};

export default Slide;