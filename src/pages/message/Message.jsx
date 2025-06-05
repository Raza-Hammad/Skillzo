import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import React, { useRef, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import newRequest from "../../utils/newRequest";
import "./Message.scss";

const Message = () => {
  const { id } = useParams();
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [message, setMessage] = useState("");
  const messagesEndRef = useRef(null);

  const queryClient = useQueryClient();

  const { isLoading, error, data } = useQuery({
    queryKey: ["messages", id],
    queryFn: () =>
      newRequest.get(`/messages/${id}`).then((res) => res.data),
  });

  const mutation = useMutation({
    mutationFn: (message) => newRequest.post(`/messages`, message),
    onSuccess: () => {
      queryClient.invalidateQueries(["messages", id]);
      setMessage("");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!message.trim()) return;
    mutation.mutate({
      conversationId: id,
      desc: message,
    });
  };

  // Auto-scroll to latest message
  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [data, mutation.isSuccess]);

  return (
    <div className="message">
      <div className="container">
        <span className="breadcrumbs">
          <Link to="/messages">Messages</Link> &gt; Conversation &gt;
        </span>
        {isLoading ? (
          <span className="loading">Loading messages...</span>
        ) : error ? (
          <span className="error" role="alert">Error loading messages.</span>
        ) : (
          <div className="messages">
            {data.map((m, idx) => (
              <div className={m.userId === currentUser._id ? "owner item" : "item"} key={m._id}>
                <img
                  src={m.userImg || "/img/noavatar.jpg"}
                  alt={m.userId === currentUser._id ? "Your avatar" : "User avatar"}
                  onError={e => { e.target.src = "/img/noavatar.jpg"; }}
                />
                <p>{m.desc}</p>
                {idx === data.length - 1 && <div ref={messagesEndRef} />}
              </div>
            ))}
          </div>
        )}
        <hr />
        <form className="write" onSubmit={handleSubmit}>
          <textarea
            type="text"
            placeholder="Write a message"
            aria-label="Write a message"
            value={message}
            onChange={e => setMessage(e.target.value)}
            disabled={mutation.isLoading}
            required
          />
          <button
            type="submit"
            disabled={mutation.isLoading || !message.trim()}
            aria-label="Send message"
          >
            {mutation.isLoading ? "Sending..." : "Send"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Message;