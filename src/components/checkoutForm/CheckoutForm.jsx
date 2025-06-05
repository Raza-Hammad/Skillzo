import React, { useEffect, useState } from "react";
import PropTypes from "prop-types";
import {
  PaymentElement,
  LinkAuthenticationElement,
  useStripe,
  useElements,
} from "@stripe/react-stripe-js";

const CheckoutForm = () => {
  const stripe = useStripe();
  const elements = useElements();

  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!stripe) return;

    const clientSecret = new URLSearchParams(window.location.search).get(
      "payment_intent_client_secret"
    );
    if (!clientSecret) return;

    stripe
      .retrievePaymentIntent(clientSecret)
      .then(({ paymentIntent }) => {
        switch (paymentIntent?.status) {
          case "succeeded":
            setMessage("Payment succeeded!");
            break;
          case "processing":
            setMessage("Your payment is processing.");
            break;
          case "requires_payment_method":
            setMessage("Your payment was not successful, please try again.");
            break;
          default:
            setMessage("Something went wrong.");
            break;
        }
      })
      .catch((err) => {
        console.error("Error retrieving payment intent:", err);
        setMessage("Failed to retrieve payment status.");
      });
  }, [stripe]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!stripe || !elements) return;

    setIsLoading(true);
    setMessage(null);

    try {
      const { error } = await stripe.confirmPayment({
        elements,
        confirmParams: {
          return_url: import.meta.env.VITE_FRONTEND_URL + "/success",
        },
      });

      if (error) {
        if (error.type === "card_error" || error.type === "validation_error") {
          setMessage(error.message);
        } else {
          setMessage("An unexpected error occurred.");
        }
        console.error("Stripe confirmPayment error:", error);
      }
    } catch (err) {
      setMessage("An unexpected error occurred.");
      console.error("Payment submission error:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const paymentElementOptions = {
    layout: "tabs",
  };

  return (
    <form id="payment-form" onSubmit={handleSubmit} autoComplete="off">
      <LinkAuthenticationElement
        id="link-authentication-element"
        onChange={(e) => setEmail(e.target.value)}
        value={email}
      />
      <PaymentElement id="payment-element" options={paymentElementOptions} />
      <button
        type="submit"
        disabled={isLoading || !stripe || !elements}
        id="submit"
        aria-busy={isLoading}
      >
        <span id="button-text">
          {isLoading ? (
            <span
              className="spinner"
              id="spinner"
              aria-label="Loading"
            ></span>
          ) : (
            "Pay now"
          )}
        </span>
      </button>
      {message && (
        <div id="payment-message" aria-live="polite">
          {message}
        </div>
      )}
    </form>
  );
};

// For future extensibility
CheckoutForm.propTypes = {};

export default CheckoutForm;