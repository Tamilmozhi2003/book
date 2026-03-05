import React,{useEffect} from 'react';
import { Link } from 'react-router-dom';
import '../assets/style/style.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import icon from '../assets/images/icon.jpg';
import Aos from 'aos';
import 'Aos/dist/aos.css';
import image9 from "../assets/images/p6.jpg";
import image10 from "../assets/images/p7.jpg";
import image12 from "../assets/images/img4.jpg";
import image13 from "../assets/images/img5.jpg";

function product() {
useEffect(() => {
    Aos.init({
      duration: 800,
      once: true,
    });
  }, []);
  return (
    <>
      
      <nav
        className="navbar navbar-expand-lg px-4 shadow-sm"
        style={{ backgroundColor:'hsl(177, 89%, 31%)' }}
      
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
     
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">📚 Popular Reads</h2>

<div class="row g-4 text-center">


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1512820790803-83ca734da794" class="book-img"/>
<h5 class="mt-3">Fantasy</h5>
<p class="text-muted">Magic & adventure stories</p>
</div>
</div>

<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d" class="book-img"/>
<h5 class="mt-3">Romance</h5>
<p class="text-muted">Love & relationship stories</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1515879218367-8466d910aaa4" class="book-img"/>
<h5 class="mt-3">Programming</h5>
<p class="text-muted">Coding & software development</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f" class="book-img"/>
<h5 class="mt-3">Psychology</h5>
<p class="text-muted">Mind & human behaviour</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src={image9} class="book-img"/>
<h5 class="mt-3">Spiritual</h5>
<p class="text-muted">Religion & philosophy</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1507842217343-583bb7270b66" class="book-img"/>
<h5 class="mt-3">Photography</h5>
<p class="text-muted">Photo techniques & guides</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src={image10} class="book-img"/>
<h5 class="mt-3">Sports</h5>
<p class="text-muted">Games & athlete stories</p>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm p-3">
<img src="https://images.unsplash.com/photo-1519682337058-a94d519337bc" class="book-img"/>
<h5 class="mt-3">Language</h5>
<p class="text-muted">Learn new languages</p>
</div>
</div>

</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Best Selling Kids Books</h2>

<div class="row g-4">


<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg" class="card-img-top" alt="Kids Book"/>
<div class="card-body text-center">
<h6 class="card-title">The Very Hungry Caterpillar</h6>
<p class="text-muted small">Eric Carle</p>
<span class="text-success fw-bold">₹250</span>
</div>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg" class="card-img-top" alt="Kids Book"/>
<div class="card-body text-center">
<h6 class="card-title">Harry Potter</h6>
<p class="text-muted small">J.K. Rowling</p>
<span class="text-success fw-bold">₹399</span>
</div>
</div>
</div>

<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/91HHqVTAJQL.jpg" class="card-img-top" alt="Kids Book"/>
<div class="card-body text-center">
<h6 class="card-title">Diary of a Wimpy Kid</h6>
<p class="text-muted small">Jeff Kinney</p>
<span class="text-success fw-bold">₹320</span>
</div>
</div>
</div>


<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/81WcnNQ-TBL.jpg" class="card-img-top" alt="Kids Book"/>
<div class="card-body text-center">
<h6 class="card-title">Charlotte's Web</h6>
<p class="text-muted small">E.B. White</p>
<span class="text-success fw-bold">₹280</span>
</div>
</div>
</div>

</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center fw-bold mb-5">Best Selling Science Books</h2>

<div class="row g-4">


<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/71UypkUjStL.jpg" class="card-img-top" alt="Science Book"/>
<div class="card-body text-center">
<h6 class="card-title">A Brief History of Time</h6>
<p class="text-muted small">Stephen Hawking</p>
<span class="text-success fw-bold">₹450</span>
</div>
</div>
</div>
<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src="https://m.media-amazon.com/images/I/71sBtM3Yi5L.jpg" class="card-img-top" alt="Science Book"/>
<div class="card-body text-center">
<h6 class="card-title">The Gene</h6>
<p class="text-muted small">Siddhartha Mukherjee</p>
<span class="text-success fw-bold">₹520</span>
</div>
</div>
</div>

<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src={image12} class="card-img-top" alt="Science Book"/>
<div class="card-body text-center">
<h6 class="card-title">The Selfish Gene</h6>
<p class="text-muted small">Richard Dawkins</p>
<span class="text-success fw-bold">₹399</span>
</div>
</div>
</div>





<div class="col-6 col-md-3">
<div class="card shadow-sm">
<img src={image13} class="card-img-top" alt="Science Book"/>
<div class="card-body text-center">
<h6 class="card-title">Astrophysics for People </h6>
<p class="text-muted small">Neil deGrasse Tyson</p>
<span class="text-success fw-bold">₹380</span>
</div>
</div>
</div>

</div>

</div>

</section>
<section class="py-5 bg-light">

<div class="container">

<h2 class="text-center mb-5 fw-bold">FIND YOUR BOOK</h2>

<div class="row g-4">


<div class="col-6 col-md-3">
<div class="product-card">
<img src="https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg" class="img-fluid" loading="eager"/>
</div>
<div class="product-title">The Alchemist</div>
<p class="text-muted small">Author: Paulo Coelho</p>
<span class="price-tag">₹299</span>
</div>



<div class="col-6 col-md-3">
<div class="product-card">
<img src="https://m.media-amazon.com/images/I/91bYsX41DVL.jpg" class="img-fluid"loading="eager"/>
</div>
<div class="product-title">Atomic Habits</div>
<p class="text-muted small">Author: James Clear</p>
<span class="price-tag">₹399</span>
</div>



<div class="col-6 col-md-3">
<div class="product-card">
<img src="https://m.media-amazon.com/images/I/81bsw6fnUiL.jpg" class="img-fluid" loading="eager"/>
</div>
<div class="product-title">Rich Dad Poor Dad</div>
<p class="text-muted small">Author: Robert Kiyosaki</p>
<span class="price-tag">₹350</span>
</div>





<div class="col-6 col-md-3">
<div class="product-card">
<img src="https://m.media-amazon.com/images/I/71UypkUjStL.jpg" class="img-fluid" loading="eager"/>
</div>
<div class="product-title">Think and Grow Rich</div>
<p class="text-muted small">Motivation Book</p>
<span class="price-tag">₹280</span>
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

export default product;