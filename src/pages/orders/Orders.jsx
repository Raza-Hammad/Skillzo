import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Orders.scss";
import { useQuery } from "@tanstack/react-query";
import newRequest from "../../utils/newRequest";

const Orders = () => {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  const [contactingId, setContactingId] = useState(null);

  const navigate = useNavigate();
  const { isLoading, error, data } = useQuery({
    queryKey: ["orders"],
    queryFn: () =>
      newRequest.get(`/orders`).then((res) => res.data),
  });

  const handleContact = async (order) => {
    if (contactingId === order._id) return;
    setContactingId(order._id);

    const sellerId = order.sellerId;
    const buyerId = order.buyerId;
    const id = sellerId + buyerId;

    try {
      const res = await newRequest.get(`/conversations/single/${id}`);
      navigate(`/message/${res.data.id}`);
    } catch (err) {
      if (err.response?.status === 404) {
        const res = await newRequest.post(`/conversations/`, {
          to: currentUser.seller ? buyerId : sellerId,
        });
        navigate(`/message/${res.data.id}`);
      }
    } finally {
      setContactingId(null);
    }
  };

  return (
    <div className="orders">
      {isLoading ? (
        <span className="loading">Loading orders...</span>
      ) : error ? (
        <span className="error" role="alert">Something went wrong loading your orders.</span>
      ) : (
        <div className="container">
          <div className="title">
            <h1>Orders</h1>
          </div>
          {data.length === 0 ? (
            <div className="empty">No orders found.</div>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Image</th>
                  <th>Title</th>
                  <th>Price</th>
                  <th>Contact</th>
                </tr>
              </thead>
              <tbody>
                {data.map((order) => (
                  <tr key={order._id}>
                    <td>
                      <img
                        className="image"
                        src={order.img || "/img/default-gig.jpg"}
                        alt={order.title ? `${order.title} cover` : "Order cover"}
                        onError={e => { e.target.src = "/img/default-gig.jpg"; }}
                      />
                    </td>
                    <td>{order.title}</td>
                    <td>₹ {order.price}</td>
                    <td>
                      <img
                        className="message"
                        src="/img/message.png"
                        alt="Contact"
                        aria-label={`Contact about order: ${order.title}`}
                        style={{ cursor: contactingId === order._id ? "not-allowed" : "pointer" }}
                        onClick={() => handleContact(order)}
                      />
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

export default Orders;