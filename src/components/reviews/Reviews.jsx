import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useState } from "react";
import newRequest from "../../utils/newRequest";
import Review from "../review/Review";
import "./Reviews.scss";

const Reviews = ({ gigId }) => {
  const [inputValue, setInputValue] = useState("");
  const [starValue, setStarValue] = useState(5);

  const queryClient = useQueryClient();
  const { isLoading, error, data } = useQuery({
    queryKey: ["reviews", gigId],
    queryFn: () =>
      newRequest.get(`/reviews/${gigId}`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (review) => newRequest.post("/reviews", review),
    onSuccess: () => {
      queryClient.invalidateQueries(["reviews", gigId]);
      setInputValue("");
      setStarValue(5);
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    mutation.mutate({ gigId, desc: inputValue, star: starValue });
  };

  return (
    <div className="reviews">
      <h2>Reviews</h2>
      {isLoading ? (
        <span className="loading">Loading reviews...</span>
      ) : error ? (
        <span className="error" role="alert">Something went wrong!</span>
      ) : (
        data.map((review) => <Review key={review._id} review={review} />)
      )}
      <div className="add">
        <h3>Add a review</h3>
        <form className="addForm" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Write your opinion"
            aria-label="Write your opinion"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            required
            disabled={mutation.isLoading}
          />
          <select
            className="custom-select"
            aria-label="Select star rating"
            value={starValue}
            onChange={(e) => setStarValue(Number(e.target.value))}
            required
            disabled={mutation.isLoading}
          >
            <option value={1}>1</option>
            <option value={2}>2</option>
            <option value={3}>3</option>
            <option value={4}>4</option>
            <option value={5}>5</option>
          </select>
          <button type="submit" disabled={mutation.isLoading || !inputValue.trim()}>
            {mutation.isLoading ? "Sending..." : "Send"}
          </button>
        </form>
        {mutation.isError && (
          <span className="error" role="alert">Failed to add review. Please try again.</span>
        )}
        {mutation.isSuccess && (
          <span className="success" role="status">Review added!</span>
        )}
      </div>
    </div>
  );
};

export default Reviews;