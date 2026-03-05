import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

import image1 from "../assets/images/img1.jpg";
import image2 from "../assets/images/img2.jpg";

import image3 from "../assets/images/img3.jpg";
import image4 from "../assets/images/p1.jpg";
import image5 from "../assets/images/p2.jpg";
import image6 from "../assets/images/p3.jpg";
import image7 from "../assets/images/p4.jpg";
import image8 from "../assets/images/p5.jpg";
import image9 from "../assets/images/p6.jpg";
import image10 from "../assets/images/p7.jpg";
function Home() {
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
<div id="carouselExampleControls" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src={image1} class="d-block w-100" alt="..."/>
    </div>
    <div class="carousel-item">
      <img src={image2} class="d-block w-100" alt="..."/>
    </div>
    
    <div class="carousel-item">
      <img src={image3} class="d-block w-100" alt="..."/>
    </div>
    
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleControls" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

<section class="hero text-center mt-5 mb-5">
<div class="container">

<h1 class="fw-bold display-5">Discover Your Next Favorite Book</h1>

<p class="lead">
Explore thousands of books from best-selling authors, novels,
education, and more.
</p>

<Link to="/Products" class="btn btn-warning btn-lg">Browse Books</Link>

</div>
</section>
<section class="py-5  mt-3"style={{ backgroundColor: "#e061c7" }}>
<div class="container mt-3">

<div class="row align-items-center">


<div class="col-md-6">
<h2 class="fw-bold text-primary mb-3">
A Paradise for Book Lovers
</h2>

<p class="lead text-muted">
From timeless classics to modern bestsellers, our bookstore
offers books for every reader. Discover stories that inspire,
educate, and entertain readers of all ages.
</p>

<p class="text-muted">
Explore thousands of books across multiple categories including
fiction, technology, education, history, and children's literature.
</p>
</div>



<div class="col-md-6">

<div class="row g-3">

<div class="col-6">
<div class="p-3 bg-white shadow rounded text-center">
<h5>📚 Huge Collection</h5>
<p class="small text-muted">Thousands of books available</p>
</div>
</div>

<div class="col-6">
<div class="p-3 bg-white shadow rounded text-center">
<h5>💡 Knowledge</h5>
<p class="small text-muted">Learn and grow with books</p>
</div>
</div>

<div class="col-6">
<div class="p-3 bg-white shadow rounded text-center">
<h5>🚚 Easy Shopping</h5>
<p class="small text-muted">Simple and fast buying</p>
</div>
</div>

<div class="col-6">
<div class="p-3 bg-white shadow rounded text-center">
<h5>⭐ Best Sellers</h5>
<p class="small text-muted">Popular books collection</p>
</div>
</div>

</div>

</div>

</div>

</div>
</section>
<div class="container my-5 text-center">

<h2 class="fw-bold mb-4">Shop By Book Category</h2>

<div class="row g-4 justify-content-center">

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" class="category-img"/>
<h6 class="mt-2">📚 Fiction</h6>
<small class="text-muted">Stories & novels</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da" class="category-img"/>
<h6 class="mt-2">📖 Education</h6>
<small class="text-muted">Academic books</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d" class="category-img"/>
<h6 class="mt-2">💻 Technology</h6>
<small class="text-muted">Programming guides</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1519682337058-a94d519337bc" class="category-img"/>
<h6 class="mt-2">🌟 Motivation</h6>
<small class="text-muted">Self improvement</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1481627834876-b7833e8f5570" class="category-img"/>
<h6 class="mt-2">👶 Kids Books</h6>
<small class="text-muted">Children stories</small>
</div>

<div class="col-6 col-sm-4 col-md-2" data-aos="flip-right">
<img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" class="category-img"/>
<h6 class="mt-2">📜 History</h6>
<small class="text-muted">Historical books</small>
</div>

</div>

</div>
<section class="py-5">
<div class="container">

<h2 class="text-center fw-bold mb-2">New Released Books</h2>
<p class="text-center text-muted mb-5">
Discover the latest books added to our bookstore collection.
</p>

<div class="row g-4">


<div class="col-6 col-md-2">
<div class="card book-card">
  
<img src={image4} class="card-img-top"/>
<div class="card-body">
<h6 class="card-title">Believe in Yourself</h6>
<p class="price">₹150</p>
</div>
</div>
</div>



<div class="col-6 col-md-2">
<div class="card book-card">
<img src={image5} class="card-img-top"/>
<div class="card-body">
<h6 class="card-title">Siddhartha</h6>
<p class="price">₹99</p>
</div>
</div>
</div>

<div class="col-6 col-md-2">
<div class="card shadow-sm h-100">

<img src="https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg" class="card-img-top"/>

<div class="card-body text-center">

<h6 class="fw-bold">The Alchemist</h6>

<p class=" fw-semibold">₹199</p>


</div>

</div>
</div>
<div class="col-6 col-md-2">
<div class="card book-card">
<img src={image6} class="card-img-top"/>
<div class="card-body">
<h6 class="card-title">Thoughts to Inspire</h6>
<p class="price">₹125</p>
</div>
</div>
</div>


<div class="col-6 col-md-2">
<div class="card book-card">
<img src={image7} class="card-img-top"/>
<div class="card-body">
<h6 class="card-title">Frozen</h6>
<p class="price">₹799</p>
</div>
</div>
</div>

<div class="col-6 col-md-2">
<div class="card book-card">
<img src={image8} class="card-img-top"/>
<div class="card-body">
<h6 class="card-title">Atomic Habits</h6>

<p class="fw-bold">₹299</p>
</div>
</div>
</div>

</div>
</div>


</section>
<br></br>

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

export default Home;