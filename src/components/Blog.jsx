import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage1 from '../assets/images/b1.avif';
import aimage2 from '../assets/images/b2.avif';

function Blog() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const blogPosts = [
    {
      id: 1,
      title: "Top 5 Benefits of Hydroponic Farming",
      excerpt: "Discover why hydroponics is becoming the future of sustainable agriculture...",
      image: aimage1,
      link: "#"
    },
    {
      id: 2,
      title: "Hydroponics vs Traditional Farming: Which is Better?",
      excerpt: "A deep dive into the advantages and limitations of hydroponics compared to soil farming...",
      image: aimage2,
      link: "#"
    },

    {
      id: 3,
      title: "Beginner’s Guide to Starting a Hydroponic Garden",
      excerpt: "Step-by-step instructions for setting up your first hydroponic system at home...",
      image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=60",
      link: "#"
    }
  ];

  const categories = ["Getting Started", "Hydroponic Systems", "Tips & Tricks", "Sustainability", "Technology"];

  const recentPosts = [
    "Hydroponics in Urban Spaces",
    "Best Plants for Hydroponic Growth",
    "How to Maintain pH Balance",
    "Cost-Effective Hydroponic Systems"
  ];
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

 

    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Our Blog</h2>
        <p className="text-muted">Insights, guides, and updates on hydroponic farming and sustainable agriculture.</p>
      </div>

      <div className="row g-4">
        {/* Blog Posts */}
        <div className="col-lg-8">
          <div className="row g-4">
            {blogPosts.map((post) => (
              <div className="col-md-6" key={post.id}>
                <div className="card h-100 shadow-sm border-0">
                  <img src={post.image} className="card-img-top" alt={post.title} />
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title fw-semibold">{post.title}</h5>
                    <p className="card-text text-muted">{post.excerpt}</p>
                    <a href={post.link} className="btn btn-success mt-auto">Read More</a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sidebar */}
        <div className="col-lg-4">
          <div className="p-4 bg-light rounded shadow-sm mb-4">
            <h5 className="fw-bold mb-3">Categories</h5>
            <ul className="list-unstyled">
              {categories.map((cat, index) => (
                <li key={index} className="mb-2">
                  <a href="#" className="text-decoration-none text-success">{cat}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 bg-light rounded shadow-sm">
            <h5 className="fw-bold mb-3">Recent Posts</h5>
            <ul className="list-unstyled">
              {recentPosts.map((title, index) => (
                <li key={index} className="mb-2">
                  <a href="#" className="text-decoration-none text-dark">{title}</a>
                </li>
              ))}
            </ul>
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
                  
                  export default Blog;
                  