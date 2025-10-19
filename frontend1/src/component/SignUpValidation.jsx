import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";  
function SignupValidation(values) {
    let errors = {};
  
    const name_pattern = /^[A-Za-z\s]+$/;
    const email_pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const password_pattern = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}$/;
  
    // Full name validation
    if (values.fullname === "") {
      errors.fullname = "Full name should not be empty";
    } else if (!name_pattern.test(values.fullname)) {
      errors.fullname = "Full name should only contain letters and spaces";
    } else {
      errors.fullname = "";
    }
  
    // Email validation
    if (values.email === "") {
      errors.email = "Email should not be empty";
    } else if (!email_pattern.test(values.email)) {
      errors.email = "Email format is invalid";
    } else {
      errors.email = "";
    }
  
    // Password validation
    if (values.password === "") {
      errors.password = "Password should not be empty";
    } else if (!password_pattern.test(values.password)) {
      errors.password =
        "Password must have at least 8 characters, including uppercase, lowercase, and a number";
    } else {
      errors.password = "";
    }
  
    return errors;
  }
  
  export default SignupValidation;
  