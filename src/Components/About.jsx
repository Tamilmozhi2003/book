import React from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import image11 from "../assets/images/about.jpg";
import image14 from "../assets/images/a1.jpg";
import image15 from "../assets/images/a2.jpg";
function About() {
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



<section
  className="d-flex align-items-center text-white"
  style={{
    backgroundImage:`url(${image11})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    height: "80vh"
  }}
>

<div className="container text-center">

<h1 className="fw-bold">Welcome to Our Book Store</h1>

<p className="lead">
Find your favorite books and enjoy the joy of reading.
Explore novels, knowledge books, and inspiring stories.
</p>

<Link to="/books" className="btn btn-warning">
Explore Books
</Link>

</div>

</section>
<section class="about-section py-5">
<div class="container">

<div class="row align-items-center">


<div class="col-md-6">
<img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" class="img-fluid rounded"/>
</div>


<div class="col-md-6">
<h2 class="fw-bold mb-3">About Our Bookstore</h2>

<p class="text-muted">
Our bookstore offers a wide collection of inspiring, educational,
and entertaining books for readers of all ages. From novels and
self-development books to children’s stories and academic titles,
we aim to promote the joy of reading.
</p>

<p class="text-muted">
We believe books have the power to inspire minds, expand knowledge,
and change lives.
</p>

</div>

</div>

</div>
</section>

<section class="py-5 text-black mt-3" style={{ backgroundColor: "#cce26a" }}>
<div class="container">

<h2 class="fw-bold mb-3">Discover the Joy of Reading</h2>

<p class="lead">
Find inspiring stories, bestselling novels, and educational books
that open new worlds of imagination and knowledge.
</p>

<p>
From students to passionate readers, our bookstore offers books
that inform, inspire, and entertain every mind.
</p>

<div class="row g-4 justify-content-center">

<div class="col-4 col-md-2">
<i class="bi bi-book fs-1 text-primary"></i>
</div>

<div class="col-4 col-md-2">
<i class="bi bi-journal-bookmark fs-1 text-success"></i>
</div>

<div class="col-4 col-md-2">
<i class="bi bi-book-half fs-1 text-warning"></i>
</div>

<div class="col-4 col-md-2">
<i class="bi bi-journal fs-1 text-danger"></i>
</div>

<div class="col-4 col-md-2">
<i class="bi bi-journals fs-1 text-info"></i>
</div>

<div class="col-4 col-md-2">
<i class="bi bi-bookmark-star fs-1 text-dark"></i>
</div>

</div>

</div>
</section>



<section class="py-5">
<div class="container">

<h2 class="text-center fw-bold mb-5">Our Mission & Vision</h2>

<div class="row g-4">

<div class="col-md-6">
<div class="card mission-card bg-light text-center">

<div class="icon-box">
<i class="fa-solid fa-bullseye"></i>
</div>

<h4 class="fw-bold">Our Mission</h4>

<p class="text-muted">
Our mission is to make reading accessible and enjoyable for everyone.
We strive to provide high-quality books at affordable prices while
encouraging people to explore knowledge, imagination, and creativity
through reading.
</p>

</div>
</div>


<div class="col-md-6">
<div class="card mission-card bg-light text-center">

<div class="icon-box">
<i class="fa-solid fa-eye"></i>
</div>

<h4 class="fw-bold">Our Vision</h4>

<p class="text-muted">
Our vision is to become a trusted destination for book lovers
around the world by offering a diverse collection of books and
creating a community that celebrates learning and literature.
</p>

</div>
</div>

</div>

</div>
</section>
<div class="container my-5 text-center">

<h2 class="fw-bold mb-4">Famous Authors</h2>

<div class="row g-4 justify-content-center">

<div class="col-6 col-sm-4 col-md-2">
<img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2" 
className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">J.K. Rowling</h6>
<small class="text-muted">Fantasy Author</small>
</div>




<div class="col-6 col-sm-4 col-md-2">
<img src={image14}  className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">George Orwell</h6>
<small class="text-muted">Political Fiction</small>
</div>

<div class="col-6 col-sm-4 col-md-2">
<img src={image15} className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">Stephen King</h6>
<small class="text-muted">Horror Novels</small>
</div>


<div class="col-6 col-sm-4 col-md-2">
<img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12"  className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">Paulo Coelho</h6>
<small class="text-muted">Inspirational</small>
</div>


<div class="col-6 col-sm-4 col-md-2">
<img src="https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e" className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">Agatha Christie</h6>
<small class="text-muted">Mystery Writer</small>
</div>


<div class="col-6 col-sm-4 col-md-2">
<img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330" className="img-fluid rounded-circle shadow"loading="eager"
  style={{ height: "120px", width: "120px", objectFit: "cover" }}
/>
<h6 class="mt-2">C.S. Lewis</h6>
<small class="text-muted">Fantasy Writer</small>
</div>

</div>

</div>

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

export default About;