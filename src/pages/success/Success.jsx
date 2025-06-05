import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import newRequest from "../../utils/newRequest";

const Success = () => {
  const { search } = useLocation();
  const navigate = useNavigate();
  const params = new URLSearchParams(search);
  const payment_intent = params.get("payment_intent");

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    let timer;
    const makeRequest = async () => {
      try {
        await newRequest.put("/orders", { payment_intent });
        setLoading(false);
        timer = setInterval(() => {
          setCountdown((prev) => {
            if (prev === 1) {
              clearInterval(timer);
              navigate("/orders");
            }
            return prev - 1;
          });
        }, 1000);
      } catch (err) {
        setError("Something went wrong. Please contact support.");
        setLoading(false);
      }
    };

    makeRequest();
    return () => clearInterval(timer);
    // eslint-disable-next-line
  }, []);

  return (
    <div className="success" style={{ textAlign: "center", marginTop: "80px" }}>
      {loading ? (
        <div aria-live="polite">Processing your payment...</div>
      ) : error ? (
        <div className="error" role="alert" style={{ color: "red" }}>{error}</div>
      ) : (
        <div aria-live="polite">
          <h2>Payment Successful!</h2>
          <p>
            You will be redirected to your orders page in {countdown} second{countdown !== 1 ? "s" : ""}.
          </p>
          <p>Please do not close the page.</p>
        </div>
      )}
    </div>
  );
};

export default Success;