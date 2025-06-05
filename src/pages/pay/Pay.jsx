import React, { useEffect, useState } from "react";
import "./Pay.scss";
import { loadStripe } from "@stripe/stripe-js";
import { Elements } from "@stripe/react-stripe-js";
import newRequest from "../../utils/newRequest";
import { useParams } from "react-router-dom";
import CheckoutForm from "../../components/checkoutForm/CheckoutForm";

const stripePromise = loadStripe(
  "pk_test_51RTQzmIKIOAx19jSJ2G1aZ1u83NbgdbIa5QTpDvY2bdLyOCNr10UBi6FlgT2TkNadmuc1ywQTVt8MxIFYn7UJ3c400COtRJ6bM"
);

const Pay = () => {
  const [clientSecret, setClientSecret] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const { id } = useParams();

  useEffect(() => {
    let isMounted = true;
    const makeRequest = async () => {
      setLoading(true);
      setError(null);
      try {
        const res = await newRequest.post(
          `/orders/create-payment-intent/${id}`
        );
        if (isMounted) {
          setClientSecret(res.data.clientSecret);
        }
      } catch (err) {
        if (isMounted) {
          setError("Failed to initialize payment. Please try again.");
        }
      }
      if (isMounted) setLoading(false);
    };
    makeRequest();
    return () => {
      isMounted = false;
    };
  }, [id]);

  const appearance = {
    theme: 'stripe',
  };
  const options = {
    clientSecret,
    appearance,
  };

  return (
    <div className="pay">
      {loading && <span className="loading" aria-live="polite">Initializing payment...</span>}
      {error && <span className="error" role="alert">{error}</span>}
      {clientSecret && !loading && !error && (
        <Elements options={options} stripe={stripePromise}>
          <CheckoutForm />
        </Elements>
      )}
      {!clientSecret && !loading && !error && (
        <span className="error" role="alert">Unable to load payment form.</span>
      )}
    </div>
  );
};

export default Pay;