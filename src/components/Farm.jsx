import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import aimage from '../assets/images/h3.jpg';
import aimage1 from '../assets/images/p1.webp';
import aimage2 from '../assets/images/p2.webp';
import aimage3 from '../assets/images/p3.webp';

function Farm() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
  const steps = [
    {
      title: "🌱 Seedling",
      description:
        "We begin by germinating seeds in a controlled environment, ensuring strong and healthy seedlings. This stage is crucial for achieving maximum growth and yield.",
      image:
aimage1    },
    {
      title: "🌿 Transplantation",
      description:
        "Once seedlings are ready, they are carefully transplanted into our hydroponic systems. Here, they receive balanced nutrients and optimal light for rapid, healthy growth.",
      image:
aimage2    },
    {
      title: "🥗 Harvest",
      description:
        "After weeks of nurturing, crops are harvested at peak freshness. Our process ensures clean, pesticide-free, and nutrient-rich produce ready for your table.",
      image:
aimage3    },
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
      {/* Title */}
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Our Hydroponic Farm</h2>
        <p className="text-dark">
          Take a look inside our modern hydroponic farm where innovation meets sustainability.
        </p>
      </div>

      {/* Farm Intro */}
      <div className="row align-items-center mb-5">
        <div className="col-md-6">
          <img src={aimage}
            alt="Hydroponic Farm"
            className="img-fluid rounded shadow-sm"
          />
        </div>
        <div className="col-md-6">
          <h3 className="fw-bold">A Sustainable Future</h3>
          <p className="text-dark">
            Our farm is built on the foundation of sustainable agriculture. With hydroponic systems, we use
            90% less water compared to traditional farming while maximizing yield and quality.
          </p>
          <p className="text-dark">
            Every crop we grow is nurtured with precision-controlled nutrients, ensuring freshness and
            nutrition for every customer.
          </p>
        </div>
      </div>

      {/* Farm Highlights */}
      <div className="row text-center g-4">
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="fw-bold">🌿 Pesticide-Free Produce</h5>
              <p className="text-dark">
                We grow healthy and fresh greens without harmful chemicals.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="fw-bold">💧 Water Efficiency</h5>
              <p className="text-dark">
                Our hydroponic systems save up to 90% water compared to traditional farming.
              </p>
            </div>
          </div>
        </div>
        <div className="col-md-4">
          <div className="card shadow-sm border-0 h-100">
            <div className="card-body">
              <h5 className="fw-bold">⚡ Smart Technology</h5>
              <p className="text-dark">
                IoT and AI-powered monitoring ensures optimal growth conditions for every crop.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  

  

    <section className="container py-5">
      <div className="text-center mb-5">
        <h2 className="display-5 fw-bold">Our Farm Process</h2>
        <p className="text-muted">
          From seed to table — discover how we grow fresh and sustainable produce with hydroponics.
        </p>
      </div>

      <div className="row g-5">
        {steps.map((step, index) => (
          <div className="col-md-4 text-center" key={index}>
            <div className="card shadow-sm border-0 h-100">
              <img
                src={step.image}
                alt={step.title}
                className="img-fluid rounded"
              />
              <div className="card-body">
                <h5 className="fw-bold">{step.title}</h5>
                <p className="text-dark">{step.description}</p>
              </div>
            </div>
          </div>
        ))}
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
                  
                  export default Farm;
                  