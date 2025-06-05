import React, { useEffect, useState } from "react";
import "./Gigs.scss";
import GigCard from "../../components/gigCard/GigCard";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";
import { useLocation } from "react-router-dom";

function Gigs() {
  const [sort, setSort] = useState("sales");
  const [open, setOpen] = useState(false);
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const { search } = useLocation();

  const { isLoading, error, data, refetch } = useQuery({
    queryKey: ["gigs", search, min, max, sort],
    queryFn: () =>
      newRequest
        .get(
          `/gigs${search}&min=${min}&max=${max}&sort=${sort}`
        )
        .then((res) => res.data),
    keepPreviousData: true,
  });

  const reSort = (type) => {
    setSort(type);
    setOpen(false);
  };

  const apply = () => {
    refetch();
  };

  // Extract category from search params for dynamic breadcrumbs and heading
  const params = new URLSearchParams(search);
  const cat = params.get("cat") || "All";
  const searchTerm = params.get("search");

  return (
    <div className="gigs">
      <div className="container">
        <span className="breadcrumbs">
          Skillzo &gt; {cat}
          {searchTerm ? ` &gt; ${searchTerm}` : ""} &gt;
        </span>
        <h1>{cat} {searchTerm ? `- ${searchTerm}` : ""}</h1>
        <p>
          Explore the boundaries of art and technology with Skillzo's AI artists
        </p>
        <div className="menu">
          <div className="left">
            <span>Budget</span>
            <input
              type="number"
              placeholder="min"
              value={min}
              onChange={e => setMin(e.target.value)}
              aria-label="Minimum budget"
              min={0}
            />
            <input
              type="number"
              placeholder="max"
              value={max}
              onChange={e => setMax(e.target.value)}
              aria-label="Maximum budget"
              min={0}
            />
            <button type="button" onClick={apply} aria-label="Apply budget filter">
              Apply
            </button>
          </div>
          <div className="right">
            <span className="sortBy">Sort by</span>
            <span className="sortType">
              {sort === "sales" ? "Best Selling" : sort === "createdAt" ? "Newest" : "Popular"}
            </span>
            <img
              src="/img/down.png"
              alt="Open sort menu"
              onClick={() => setOpen(!open)}
              tabIndex={0}
              aria-label="Open sort menu"
              style={{ cursor: "pointer" }}
              onKeyDown={e => (e.key === "Enter" || e.key === " ") && setOpen(!open)}
            />
            {open && (
              <div className="rightMenu">
                {sort !== "createdAt" && (
                  <span onClick={() => reSort("createdAt")}>Newest</span>
                )}
                {sort !== "sales" && (
                  <span onClick={() => reSort("sales")}>Best Selling</span>
                )}
                {sort !== "popular" && (
                  <span onClick={() => reSort("popular")}>Popular</span>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="cards">
          {isLoading ? (
            <span className="loading">Loading gigs...</span>
          ) : error ? (
            <span className="error" role="alert">Something went wrong!</span>
          ) : data && data.length > 0 ? (
            data.map((gig) => <GigCard key={gig._id} item={gig} />)
          ) : (
            <span>No gigs found matching your criteria.</span>
          )}
        </div>
      </div>
    </div>
  );
}

export default Gigs;