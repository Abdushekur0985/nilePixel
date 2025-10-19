
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

function Validation(values) {
    let error = {};
    
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  
    // Email validation
    if (values.email === "") {
      error.email = "Email should not be empty";
    } else if (!email_pattern.test(values.email)) {
      error.email = "Email didn't match";
    } else {
      error.email = "";
    }
  
    // Password validation
    if (values.password === "") {
      error.password = "Password should not be empty";
    } else if (!password_pattern.test(values.password)) {
      error.password = "Password didn't match (must contain uppercase, lowercase, number and at least 8 chars)";
    } else {
      error.password = "";
    }
  
    return error;
  }
  
  export default Validation;
  