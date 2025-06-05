import React, { useState } from "react";
import "./Featured.scss";
import { useNavigate } from "react-router-dom";

function Featured() {
  const [input, setInput] = useState("");
  const navigate = useNavigate();

  const handleSubmit = () => {
    if (input.trim()) {
      navigate(`/gigs?search=${encodeURIComponent(input)}`);
    }
  };

  const handleInputKeyDown = (e) => {
    if (e.key === "Enter") {
      handleSubmit();
    }
  };

  const handlePopularClick = (term) => {
    setInput(term);
    navigate(`/gigs?search=${encodeURIComponent(term)}`);
  };

  return (
    <div className="featured">
      <div className="container">
        <div className="left">
          <div className="title">
            <h1>
              Connecting you with the perfect <span>freelance</span> service,
              instantly
            </h1>
          </div>
          <div className="search">
            <div className="searchInput">
              <img src="/img/search.png" alt="Search icon" />
              <input
                type="text"
                placeholder="Search for any service..."
                aria-label="Search for any service"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleInputKeyDown}
              />
            </div>
            <button onClick={handleSubmit} disabled={!input.trim()}>
              Search
            </button>
          </div>
          <div className="popular">
            <span>Popular:</span>
            <button onClick={() => handlePopularClick("Web Design")}>Web Design</button>
            <button onClick={() => handlePopularClick("WordPress")}>WordPress</button>
            <button onClick={() => handlePopularClick("Logo Design")}>Logo Design</button>
            <button onClick={() => handlePopularClick("AI Services")}>AI Services</button>
          </div>
        </div>
        <div className="right">
          <img src="/img/mman.png" alt="Freelancer illustration" />
        </div>
      </div>
    </div>
  );
}

export default Featured;
