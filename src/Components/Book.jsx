import React from "react";
import { Link } from "react-router-dom";
import "../assets/style/style.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min";
import icon from "../assets/images/icon.jpg";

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
      

<section class="py-5  text-danger mt-3 mb-3" style={{ backgroundColor: "#37b3d2" }}>
  <div class="container">

    <h2 class="fw-bold mb-3">
      A World of Knowledge Awaits
    </h2>

    <p className="lead text-black">
      Explore a wide collection of books including fiction, technology,
      history, biography, and motivational titles for readers of all ages.
    </p>

   

  </div>
</section>



    <section class="py-5"style={{ backgroundColor: "#afb7b9" }}>

<div class="container">

<h2 class="text-center fw-bold mb-5">🔥Trending Books</h2>

<div class="row g-4 text-center">


<div class="col-6 col-md-3" >
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-search fs-1 text-primary"></i>
<h5 class="mt-3">Mystery</h5>
<p class="text-muted">Detective & crime stories</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-person-lines-fill fs-1 text-success"></i>
<h5 class="mt-3">Biography</h5>
<p class="text-muted">Life stories of famous people</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-briefcase-fill fs-1 text-warning"></i>
<h5 class="mt-3">Business</h5>
<p class="text-muted">Entrepreneurship & finance</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-heart-pulse-fill fs-1 text-danger"></i>
<h5 class="mt-3">Health</h5>
<p class="text-muted">Fitness & wellness guides</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-airplane-fill fs-1 text-info"></i>
<h5 class="mt-3">Travel</h5>
<p class="text-muted">Travel guides & adventures</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-egg-fried fs-1 text-warning"></i>
<h5 class="mt-3">Cooking</h5>
<p class="text-muted">Recipes & cooking tips</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-palette-fill fs-1 text-primary"></i>
<h5 class="mt-3">Art & Design</h5>
<p class="text-muted">Creative arts & illustration</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-4 category-card" style={{ backgroundColor: "#e9b4e8" }}>
<i class="bi bi-pencil-fill fs-1 text-secondary"></i>
<h5 class="mt-3">Poetry</h5>
<p class="text-muted">Classic & modern poems</p>
</div>
</div>

</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Book Blog</h2>

<div class="row g-4">

<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" class="card-img-top"loading="eager"/>

<div class="card-body">

<h5>Top 10 Books to Read</h5>

<p class="text-muted">
Discover the best books that inspire and motivate readers.
</p>

<button class="btn btn-outline-primary">Read More</button>

</div>
</div>
</div>

<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1524578271613-d550eacf6090" class="card-img-top" loading="eager"/>

<div class="card-body">

<h5>Benefits of Reading Books</h5>

<p class="text-muted">
Reading improves focus, creativity, and knowledge.
</p>

<button class="btn btn-outline-primary">Read More</button>

</div>
</div>
</div>


<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" class="card-img-top" loading="eager"/>

<div class="card-body">

<h5>Discover New Books</h5>

<p class="text-muted">
Explore a wide collection of novels, educational books, and inspiring stories from popular authors.
</p>

<button class="btn btn-outline-primary">Explore Books</button>

</div>
</div>
</div>
<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d" class="card-img-top" loading="eager"/>

<div class="card-body">

<h5>Reading for Knowledge</h5>

<p class="text-muted">
Books help expand knowledge, improve vocabulary, and develop creative thinking.
</p>

<button class="btn btn-outline-primary">Start Reading</button>

</div>
</div>
</div>
<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1519682337058-a94d519337bc" class="card-img-top" loading="eager"/>

<div class="card-body">

<h5>Student Learning Books</h5>

<p class="text-muted">
Educational books designed to help students learn faster and achieve academic success.
</p>

<button class="btn btn-outline-primary">Browse Books</button>

</div>
</div>
</div>
<div class="col-md-4">
<div class="card shadow">

<img src="https://images.unsplash.com/photo-1521587760476-6c12a4b040da" class="card-img-top" loading="eager"/>

<div class="card-body">

<h5>Best Selling Books</h5>

<p class="text-muted">
Find the most popular and trending books loved by readers around the world.
</p>

<button class="btn btn-outline-primary">View Best Sellers</button>

</div>
</div>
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

export default Home;