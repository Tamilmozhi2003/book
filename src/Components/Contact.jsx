import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image16 from "../assets/images/cont.jpg";
function Contact() {
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor: 'hsl(177, 89%, 31%)' }}
      
      >
        <div className="container-fluid">
          {/* Brand Logo + Text */}
          <Link className="navbar-brand text-white fw-bold d-flex align-items-center" to="/">
            <img
              src={icon}
              alt="logo"
              className="img-fluid me-2"
              loading="eager"
              style={{ width: "45px", height: "45px", borderRadius: "8px" }}
            />
  BOOKSTORE
          </Link>
      
          {/* Toggler */}
          <button
            className="navbar-toggler bg-white mx-2"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
      
          {/* Menu Items */}
           <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
      <ul className="navbar-nav align-items-lg-center">
                              <li className="nav-item mx-2">
                                <Link to="/" className="nav-link text-black d-flex align-items-center">Home</Link>
                              </li>
                           <li className="nav-item mx-2">
                                <Link to="/Products" className="nav-link text-black d-flex align-items-center">Categories</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/About" className="nav-link text-black d-flex align-items-center">About</Link>
                              </li>
                              <li className="nav-item mx-2">
                                <Link to="/Book" className="nav-link text-black d-flex align-items-center">Books</Link>
                              </li>
                              
                               <li className="nav-item mx-2">
                                <Link to="/Contact" className="nav-link text-black d-flex align-items-center">get in Touch</Link>
                              </li>                
               
      
              <li className="nav-item mx-2 mb-2 px-2">
                <form className="d-flex" role="search">
                  <input
                    className="form-control"
                    type="search"
                    placeholder="Search..."
                    aria-label="Search"
                  />
                 
                </form>
              
      </li>
    
              
      
              {/* Login Button */}
              <li className="nav-item mx-2">
                <Link
                  to="/login"
                  className="btn btn-primary fw-bold  px-3 py-1 d-flex align-items-center"
                >
                  Login
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>
<div className=" mt-2 mb-2">
  <img src ={image16} className="d-block w-100" alt="bike"/>
</div>

<section class="py-5 bg-light">
<div class="container">

<h2 class="text-center fw-bold mb-5">Contact Our Bookstore</h2>

<div class="row g-4">


<div class="col-md-4">

<div class="d-flex mb-4">
<div class="me-3 fs-2 text-primary">
<i class="bi bi-geo-alt-fill"></i>
</div>
<div>
<h6 class="fw-bold">Address</h6>
<p class="text-muted mb-0">123 Book Street, Reading City</p>
</div>
</div>

<div class="d-flex mb-4">
<div class="me-3 fs-2 text-success">
<i class="bi bi-telephone-fill"></i>
</div>
<div>
<h6 class="fw-bold">Phone</h6>
<p class="text-muted mb-0">+91 98765 43210</p>
</div>
</div>

<div class="d-flex">
<div class="me-3 fs-2 text-danger">
<i class="bi bi-envelope-fill"></i>
</div>
<div>
<h6 class="fw-bold">Email</h6>
<p class="text-muted mb-0">bookstore@email.com</p>
</div>
</div>

</div>



<div class="col-md-8">

<form class="p-4 shadow rounded bg-dark">

<div class="row">

<div class="col-md-6 mb-3">
<input type="text" class="form-control" placeholder="Your Name"/>
</div>

<div class="col-md-6 mb-3">
<input type="email" class="form-control" placeholder="Your Email"/>
</div>

</div>

<div class="mb-3">
<input type="text" class="form-control" placeholder="Subject"/>
</div>

<div class="mb-3">
<textarea class="form-control" rows="4" placeholder="Your Message"></textarea>
</div>

<button class="btn btn-primary">Send Message</button>

</form>

</div>

</div>

</div>
</section>


<footer class="pt-5 pb-4" style={{ backgroundColor: "#63e9db" }}>

<div class="container">

<div class="row">


<div class="col-md-3">
<h5 class="fw-bold text-success">📚 BookStore</h5>
<p class="text-muted">
Your one-stop destination for novels, educational books,
and inspiring stories for every reader.
</p>
</div>

<div class="col-md-3">
<h6 class="fw-bold">Popular Authors</h6>
<p class="text-muted mb-1">J.K. Rowling</p>
<p class="text-muted mb-1">Stephen King</p>
<p class="text-muted mb-1">Agatha Christie</p>
<p class="text-muted mb-1">Paulo Coelho</p>
</div>

<div class="col-md-3">
<h6 class="fw-bold">Book Categories</h6>
<ul class="list-unstyled">
<li class="text-muted">Fiction</li>
<li class="text-muted">Education</li>
<li class="text-muted">Technology</li>
<li class="text-muted">Motivation</li>
</ul>
</div>


<div class="col-md-3">
<h6 class="fw-bold">Newsletter</h6>
<p class="text-muted">Subscribe for new book updates</p>

<form>
<input type="email" class="form-control mb-2" placeholder="Enter email"/>
<button class="btn btn-success btn-sm w-100">Subscribe</button>
</form>
</div>

</div>

<hr class="border-dark  mt-4"/>

<p class="text-center text-muted mb-0">
© 2026 BookStore. All Rights Reserved.
</p>

</div>
</footer>
      </>
  );
}

export default Contact;