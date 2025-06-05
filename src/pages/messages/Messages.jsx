import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React from "react";
import { Link } from "react-router-dom";
import newRequest from "../../utils/newRequest";
import "./Messages.scss";
import moment from "moment";

const Messages = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));

  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["conversations"],
    queryFn: () =>
      newRequest.get(`/conversations`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (id) => newRequest.put(`/conversations/${id}`),
    onSuccess: () => {
      queryClient.invalidateQueries(["conversations"]);
    },
  });

  const handleRead = (id) => {
    mutation.mutate(id);
  };

  return (
    <div className="messages">
      {isLoading ? (
        <span className="loading">Loading messages...</span>
      ) : error ? (
        <span className="error" role="alert">Something went wrong loading your messages.</span>
      ) : (
        <div className="container">
          <div className="title">
            <h1>Messages</h1>
          </div>
          {data.length === 0 ? (
            <div className="empty">No conversations found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>{currentUser.isSeller ? "Buyer" : "Seller"}</th>
                  <th>Last Message</th>
                  <th>Date</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {data.map((c) => (
                  <tr
                    className={
                      ((currentUser.isSeller && !c.readBySeller) ||
                        (!currentUser.isSeller && !c.readByBuyer))
                        ? "active"
                        : ""
                    }
                    key={c.id}
                  >
                    <td>
                      {/* If you have user info, show avatar and name here */}
                      {currentUser.isSeller ? c.buyerId : c.sellerId}
                    </td>
                    <td>
                      <Link to={`/message/${c.id}`} className="link" aria-label="Open conversation">
                        {c?.lastMessage
                          ? c.lastMessage.substring(0, 100) + (c.lastMessage.length > 100 ? "..." : "")
                          : <span style={{ color: "#aaa" }}>No messages yet</span>}
                      </Link>
                    </td>
                    <td>{moment(c.updatedAt).fromNow()}</td>
                    <td>
                      {((currentUser.isSeller && !c.readBySeller) ||
                        (!currentUser.isSeller && !c.readByBuyer)) && (
                        <button
                          onClick={() => handleRead(c.id)}
                          disabled={mutation.isLoading}
                          aria-label="Mark as read"
                        >
                          {mutation.isLoading ? "Marking..." : "Mark as Read"}
                        </button>
                      )}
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
};

export default Messages;