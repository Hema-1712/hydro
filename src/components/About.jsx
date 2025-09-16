import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/a.jpg';
import aimage1 from '../assets/images/a1.jpg';

function About() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  return (
        <>
          {/* Navbar */}
          <nav className="navbar navbar-expand-lg    px-4" style={{ backgroundColor:'green' }} data-aos="fade-right">
            <div className="container-fluid">
              <Link className="navbar-brand text-white" to="/">HYDROBLOOM</Link>
              <Link to="/">
                                      <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
                                      </Link>
              <button className="navbar-toggler justify-content-end  bg-white mx-3" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
                <span className="navbar-toggler-icon"></span>
              </button>
    
              <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
                <ul className="navbar-nav">
                  <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
                                  <li className="nav-item mx-2"><Link to="/shop" className="nav-link text-white">OUR SHOP</Link></li>
  
                  <li className="nav-item mx-2"><Link to="/farm" className="nav-link text-white">FARM</Link></li>
                  <li className="nav-item mx-2"><Link to="/blog" className="nav-link text-white">BLOG</Link></li>
  
                   <li className="nav-item mx-2"><Link to="/about" className="nav-link text-white">ABOUT US</Link></li>
                  <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
  
                   <li className="nav-item mx-2"><Link to="/Signin" className="nav-link text-white">SIGNIN</Link></li>
  
                  
  
  
  
                </ul>
                  
              </div>
            
            </div>
             
        </nav>
<div className="container mt-5 mb-5">
<img src={aimage} className='img-fluid' alt='Organicimage' style={{borderRadius:'12px'}} />
</div>


<div className="container mt-5 mb-5">
  <div className="row">
    <div className="col-md-6">
     <h2> 🌱 About Us</h2>

At HYDROBLOOM, we believe the future of farming is sustainable, clean, and efficient. Our mission is to make fresh, pesticide-free produce accessible to everyone through advanced hydroponic farming systems.

Unlike traditional soil-based farming, hydroponics allows plants to thrive in nutrient-rich water solutions, using 90% less water and requiring less space. This makes it the perfect solution for urban living, eco-conscious communities, and future-ready agriculture.
 <p className="text-dark mb-3">
We’re passionate about delivering <strong>fresh, pesticide-free produce</strong> while conserving resources and reducing waste. Whether you’re a home grower, a restaurant, or a commercial farm, we help you grow smarter, healthier, and greener.
</p>


<h5 className="fw-semibold mt-3">Who We Serve</h5>
<ul className="list-unstyled ms-2">
<li className="mb-2">🌱 Home growers and hobbyists – year-round produce</li>
<li className="mb-2">🥗 Restaurants and chefs – consistent, local ingredients</li>
<li className="mb-2">🏙️ Urban farms and commercial growers – scalable systems</li>
</ul>


<div className="mt-4">
<a href="#contact" className="btn btn-success me-2">Contact Us</a>
<a href="#products" className="btn btn-outline-success">Our Systems</a>
</div>
    </div>
    <div className="col-md-6">
      <img src={aimage1} className='img-fluid' alt='Organicimage' style={{borderRadius:'12px'}} />

    </div>
  </div>
</div>
<section className="container py-5">
<div className="row text-center">
<div className="col-md-6 mb-4">
<div className="p-4 border rounded h-100 shadow-sm">
<h3 className="fw-bold mb-3 text-success">Our Mission</h3>
<p className="text-muted">
Our mission is to revolutionize agriculture by making fresh, healthy produce accessible to everyone. We are committed to promoting sustainable farming practices, reducing environmental impact, and empowering communities to grow more with less.
</p>
</div>
</div>
<div className="col-md-6 mb-4">
<div className="p-4 border rounded h-100 shadow-sm">
<h3 className="fw-bold mb-3 text-success">Our Vision</h3>
<p className="text-muted">
We envision a greener, healthier future where hydroponic farming is a mainstream solution to global food challenges. By harnessing technology and innovation, we aim to create resilient food systems that nourish both people and the planet.
</p>
</div>
</div>
</div>
</section>
<section className="container py-5">
<h2 className="text-center fw-bold mb-5">Our Core Values</h2>
<div className="row text-center g-4">
<div className="col-md-4">
<div className="p-4 border rounded h-100 shadow-sm">
<h5 className="fw-semibold text-success mb-2">Sustainability</h5>
<p className="text-muted">We prioritize eco-friendly practices that conserve water, reduce waste, and protect our planet for future generations.</p>
</div>
</div>
<div className="col-md-4">
<div className="p-4 border rounded h-100 shadow-sm">
<h5 className="fw-semibold text-success mb-2">Innovation</h5>
<p className="text-muted">We embrace cutting-edge hydroponic technology to make farming smarter, more efficient, and accessible to everyone.</p>
</div>
</div>
<div className="col-md-4">
<div className="p-4 border rounded h-100 shadow-sm">
<h5 className="fw-semibold text-success mb-2">Community</h5>
<p className="text-muted">We believe in building strong connections with growers, families, and businesses to create a healthier, united future.</p>
</div>
</div>
</div>
</section>
           <footer>
                          <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="slide-right">
        
                                                  <div className="footer-links">
                                                    <h3>HYDROBLOOM</h3>
                                                    <ul>
                                                      <li><Link to="/">Home</Link></li>
                                                      <li><Link to="/shop">Our Shop</Link></li>
                                                      <li><Link to="/about">About us</Link></li>
                                                      <li><Link to="/contact">Get In Touch</Link></li>
                                                      <li><Link to="/farm">Our Farm</Link></li>
        
                                                    </ul>
                                                  </div>
        
        
                                                  <div className="footer-links">
                                                    <h3>SUPPORT</h3>
                                                    <ul>
                                                      <li><a href="#">Terms</a></li>
                                                      <li><a href="#">Help and Support</a></li>
                                                      <li><a href="#">Privacy Policy</a></li>
                                                      <li><a href="#">No Refund</a></li>
                                                      <li><a href="#">Shipping Policy</a></li>
        
        
                                                    </ul>
                                                  </div>
        
                                                  <div className="footer-links">
                                                    <h3>DEVELOPERS</h3>
                                                    <ul>
                                                      <li><a href="#">Support</a></li>
                                                      <li><a href="#">Press</a></li>
                                                      <li><a href="#">Legal</a></li>
                                                      <li><a href="#">FAQs</a></li>
                                                      <li><a href="#">Career</a></li>
        
                                                      <li><a href="#">Terms And Conditions</a></li>
        
                                                    </ul>
                                                  </div>
        
                                                  <div className="footer-links">
                                                    <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
                                                    <p className="mb-3">Enter your email and we'll send you a coupon with 10% off your next order.</p>
                                                    <form className="d-flex flex-column flex-sm-row gap-2">
                                                      <input type="email" className="form-control" placeholder="Enter your email" required />
                                                      <button className="btn btn-danger">Subscribe</button>
                                                    </form>
                                                  </div>
                                                </div><div className="footer-bottom" data-aos="flip-right">
                                                    <div className="icons" data-aos="flip-right">
                                                      <i className="bi bi-facebook"></i>
                                                      <i className="bi bi-linkedin"></i>
                                                      <i className="bi bi-pinterest"></i>
                                                      <i className="bi bi-whatsapp"></i>
                                                      <i className="bi bi-instagram"></i>
                                                    </div>
                                                    <p>HYDROBLOOM&copy; 2025 All rights reserved.</p>
                                                  </div>
                        </footer>
                      </>
                    );
                  }
                  
                  export default About;
                