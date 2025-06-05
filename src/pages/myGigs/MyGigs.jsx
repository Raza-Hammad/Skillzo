import React from "react";
import { Link } from "react-router-dom";
import "./MyGigs.scss";
import getCurrentUser from "../../utils/getCurrentUser.js";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";

function MyGigs() {
  const currentUser = getCurrentUser();

  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["myGigs"],
    queryFn: () =>
      newRequest.get(`/gigs?userId=${currentUser._id}`).then((res) => res.data),
    onError: (err) => {
      console.error("Error fetching data:", err);
    },
  });

  const mutation = useMutation({
    mutationFn: (id) => newRequest.delete(`/gigs/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["myGigs"]);
    },
  });

  const handleDelete = (id) => {
    mutation.mutate(id);
  };

  return (
    <div className="myGigs">
      {isLoading ? (
        <span className="loading">Loading gigs...</span>
      ) : error ? (
        <span className="error" role="alert">Something went wrong loading your gigs.</span>
      ) : (
        <div className="container">
          <div className="title">
            <h1>Gigs</h1>
            {currentUser.isSeller && (
              <Link to="/add">
                <button aria-label="Add new gig">Add New Gig</button>
              </Link>
            )}
          </div>
          {data.length === 0 ? (
            <div className="empty">No gigs found. Click "Add New Gig" to create one.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Sales</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((gig) => (
                  <tr key={gig._id}>
                    <td>
                      <img
                        className="image"
                        src={gig.cover || "/img/default-gig.jpg"}
                        alt={gig.title ? `${gig.title} cover` : "Gig cover"}
                        onError={e => { e.target.src = "/img/default-gig.jpg"; }}
                      />
                    </td>
                    <td>{gig.title}</td>
                    <td>₹ {gig.price}</td>
                    <td>{gig.sales}</td>
                    <td>
                      <button
                        className="delete-btn"
                        onClick={() => handleDelete(gig._id)}
                        disabled={mutation.isLoading}
                        aria-label={`Delete gig: ${gig.title}`}
                        style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                      >
                        <img
                          className="delete"
                          src="/img/delete.png"
                          alt="Delete"
                          style={{ width: 20, height: 20 }}
                        />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
}

export default MyGigs;
