import React, { useState } from "react";
import upload from "../../utils/upload";
import "./Register.scss";
import newRequest from "../../utils/newRequest";
import { useNavigate } from "react-router-dom";

function Register() {
  const [file, setFile] = useState(null);
  const [user, setUser] = useState({
    username: "",
    email: "",
    password: "",
    img: "",
    country: "",
    isSeller: false,
    desc: "",
    phone: "",
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const navigate = useNavigate();

  // Regex patterns
  const usernameRegex = /^[a-zA-Z0-9_]{3,16}$/;
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
  // Pakistan phone: +92XXXXXXXXXX or 03XXXXXXXXX
  const phoneRegex = /^(\+92|0)3[0-9]{9}$/;

  // Validation function
  const validate = (field, value) => {
    switch (field) {
      case "username":
        if (!usernameRegex.test(value)) {
          return "Username must be 3-16 characters, letters, numbers, or underscores.";
        }
        break;
      case "email":
        if (!emailRegex.test(value)) {
          return "Enter a valid email address.";
        }
        break;
      case "password":
        if (!passwordRegex.test(value)) {
          return "Password must be at least 6 characters and contain a number.";
        }
        break;
      case "country":
        if (!value.trim()) {
          return "Country is required.";
        }
        break;
      case "phone":
        if (user.isSeller && !phoneRegex.test(value)) {
          return "Enter a valid Pakistani phone number (e.g. +923001234567 or 03001234567).";
        }
        break;
      case "desc":
        if (user.isSeller && value.trim().length < 10) {
          return "Description must be at least 10 characters.";
        }
        break;
      default:
        return "";
    }
    return "";
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((prev) => ({ ...prev, [name]: value }));

    // Validate on change
    setErrors((prev) => ({
      ...prev,
      [name]: validate(name, value),
    }));
  };

  const handleSeller = (e) => {
    setUser((prev) => ({ ...prev, isSeller: e.target.checked }));
    // Clear seller-specific errors if unchecked
    if (!e.target.checked) {
      setErrors((prev) => ({
        ...prev,
        phone: "",
        desc: "",
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validate all fields before submit
    const newErrors = {};
    Object.keys(user).forEach((key) => {
      if (key === "img") return;
      const err = validate(key, user[key]);
      if (err) newErrors[key] = err;
    });
    // Profile picture is now optional
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    setIsSubmitting(true);
    try {
      let url = "";
      if (file) {
        url = await upload(file);
      }
      await newRequest.post("/auth/register", {
        ...user,
        img: url,
      });
      navigate("/");
    } catch (err) {
      setErrors({ submit: "Registration failed. Please try again." });
    }
    setIsSubmitting(false);
  };

  // Check if all required fields are valid and filled
  const isFormValid =
    usernameRegex.test(user.username) &&
    emailRegex.test(user.email) &&
    passwordRegex.test(user.password) &&
    user.country.trim() &&
    (!user.isSeller ||
      (phoneRegex.test(user.phone) && user.desc.trim().length >= 10));

  return (
    <div className="register">
      <form onSubmit={handleSubmit} autoComplete="off">
        <div className="left">
          <h1>Create a new account</h1>
          <label htmlFor="username">Username</label>
          <input
            id="username"
            name="username"
            type="text"
            placeholder="e.g. johndoe (3-16 letters, numbers, _ )"
            aria-label="Username"
            value={user.username}
            onChange={handleChange}
            required
          />
          {errors.username && <div className="error" role="alert">{errors.username}</div>}

          <label htmlFor="email">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            placeholder="e.g. johndoe@email.com"
            aria-label="Email"
            value={user.email}
            onChange={handleChange}
            required
          />
          {errors.email && <div className="error" role="alert">{errors.email}</div>}

          <label htmlFor="password">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            placeholder="At least 6 characters, 1 number"
            aria-label="Password"
            value={user.password}
            onChange={handleChange}
            required
          />
          {errors.password && <div className="error" role="alert">{errors.password}</div>}

          <label htmlFor="profilePic">Profile Picture (optional)</label>
          <input
            id="profilePic"
            type="file"
            aria-label="Profile Picture"
            accept="image/*"
            onChange={(e) => setFile(e.target.files[0])}
          />
          {errors.img && <div className="error" role="alert">{errors.img}</div>}

          <label htmlFor="country">Country</label>
          <input
            id="country"
            name="country"
            type="text"
            placeholder="e.g. Pakistan"
            aria-label="Country"
            value={user.country}
            onChange={handleChange}
            required
          />
          {errors.country && <div className="error" role="alert">{errors.country}</div>}

          {isFormValid && (
            <button type="submit" disabled={isSubmitting}>
              {isSubmitting ? "Registering..." : "Register"}
            </button>
          )}
          {errors.submit && <div className="error" role="alert">{errors.submit}</div>}
        </div>
        <div className="right">
          <h1>I want to become a seller</h1>
          <div className="toggle">
            <label htmlFor="isSeller">Activate the seller account</label>
            <label className="switch">
              <input
                id="isSeller"
                type="checkbox"
                checked={user.isSeller}
                onChange={handleSeller}
                aria-label="Activate seller account"
              />
              <span className="slider round"></span>
            </label>
          </div>
          <label htmlFor="phone">Phone Number</label>
          <input
            id="phone"
            name="phone"
            type="text"
            placeholder="e.g. +923001234567 or 03001234567"
            aria-label="Phone Number"
            value={user.phone || ""}
            onChange={handleChange}
            disabled={!user.isSeller}
            required={user.isSeller}
          />
          {user.isSeller && errors.phone && <div className="error" role="alert">{errors.phone}</div>}

          <label htmlFor="desc">Description</label>
          <textarea
            id="desc"
            placeholder="A short description of yourself (min 10 characters)"
            name="desc"
            cols="30"
            rows="5"
            aria-label="Description"
            value={user.desc}
            onChange={handleChange}
            disabled={!user.isSeller}
            required={user.isSeller}
          ></textarea>
          {user.isSeller && errors.desc && <div className="error" role="alert">{errors.desc}</div>}
        </div>
      </form>
    </div>
  );
}

export default Register;
