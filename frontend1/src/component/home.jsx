
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";

import { Link } from "react-router-dom";
function Home() {
  return (
    <div>
      {/* 🌍 Hero Section */}
      <section
        className="text-white d-flex align-items-center justify-content-center text-center"
        style={{
          background:
            "linear-gradient(to right, #0a3d62, #3c6382, #60a3bc)",
          height: "100vh",
        }}
      >
        <div>
          <h1 className="display-3 fw-bold mb-3">NilePixel Tech</h1>
          <p className="lead fs-4 mb-4">
            Blending Heritage & Innovation — Inspired by the Nile, Built on the Pixel.
          </p>
          <a href="#about" className="btn btn-light btn-lg fw-bold px-5">
            Explore More
          </a>
        </div>
      </section>

      {/* 🏛 About Section */}
      <section id="about" className="py-5 bg-light text-center">
        <div className="container">
          <h2 className="fw-bold mb-4">Who We Are</h2>
          <p className="text-muted mx-auto" style={{ maxWidth: "700px" }}>
            <strong>NilePixel Tech</strong> blends heritage and innovation —
            drawing strength from the Nile, a symbol of life, connection, and growth,
            and combining it with the Pixel, the building block of modern digital creation.
            Together, we represent a team rooted in African identity yet reaching global standards.
          </p>
        </div>
      </section>

      {/* ⚙️ Services Section */}
      <section className="py-5 text-center">
        <div className="container">
          <h2 className="fw-bold mb-5">Our Motto — Design. Develop. Deliver.</h2>

          <div className="row g-4">
            {/* Design */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h4 className="fw-bold mb-3">🎨 Design</h4>
                  <p className="text-muted">
                    We craft intuitive and beautiful user experiences — transforming ideas into visually compelling realities that resonate with people and purpose.
                  </p>
                </div>
              </div>
            </div>

            {/* Develop */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h4 className="fw-bold mb-3">💻 Develop</h4>
                  <p className="text-muted">
                    From web to mobile, we build scalable, modern, and responsive applications that deliver real value — merging creativity with technical excellence.
                  </p>
                </div>
              </div>
            </div>

            {/* Deliver */}
            <div className="col-md-4">
              <div className="card shadow-sm border-0 h-100">
                <div className="card-body">
                  <h4 className="fw-bold mb-3">🚀 Deliver</h4>
                  <p className="text-muted">
                    We don’t just build — we deliver. On time, with precision, and with results that inspire confidence and success for our clients and learners alike.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 🌟 Call to Action */}
      <section
        className="text-center text-white py-5"
        style={{ background: "linear-gradient(to right, #1e3799, #4a69bd)" }}
      >
        <div className="container">
          <h2 className="fw-bold mb-3">Join Our Creative Journey</h2>
          <p className="lead mb-4">
            Partner with NilePixel Tech — where creativity meets code, and ideas become impact.
          </p>
          <Link  to ="/login" className="btn btn-light btn-lg fw-bold px-5">
            Get in Touch
          </Link>
        </div>
      </section>

      {/* 🌐 Footer */}
      <footer className="text-center py-4 bg-dark text-light">
        <p className="mb-0">
          © {new Date().getFullYear()} NilePixel Tech — Design. Develop. Deliver.
        </p>
      </footer>
    </div>
  );
}

export default Home;
