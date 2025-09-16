import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { FaTruck, FaLeaf, FaBoxOpen } from "react-icons/fa";
import { MdAccessTime } from "react-icons/md";
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Home() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      q: "What is hydroponics?",
      a: "Hydroponics is a method of growing plants without soil, using nutrient-rich water to deliver essential minerals directly to the roots."
    },
    {
      q: "Is hydroponic produce organic?",
      a: "While not grown in soil, hydroponic produce is pesticide-free, clean, and nutrient-rich, making it a healthy choice."
    },
    {
      q: "How much water does hydroponics save?",
      a: "Hydroponic farming uses up to 90% less water compared to traditional farming methods."
    },
    {
      q: "Can I start hydroponics at home?",
      a: "Yes! Hydroponics systems can be scaled from small home setups to large commercial farms."
    }
  ];
  const guarantees = [
    {
      icon: <FaTruck size={40} className="text-success mb-3" />,
      title: "Free Shipping",
      text: "Free Shipping for orders over ₹399",
    },
    {
      icon: <MdAccessTime size={40} className="text-success mb-3" />,
      title: "Next Day Delivery",
      text: "We deliver next day in Bangalore",
    },
    {
      icon: <FaLeaf size={40} className="text-success mb-3" />,
      title: "100% Organic",
      text: "Chemical Free & Fresh products",
    },
    {
      icon: <FaBoxOpen size={40} className="text-success mb-3" />,
      title: "Nutrient Rich",
      text: "Our products are 100% nutrient-rich",
    },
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

      {/* Hero Section */}
      <section className="bg-success text-white text-center py-5">
        <div className="container">
          <h1 className="display-4 fw-bold">Welcome to  Hydroblooms</h1>
          <p className="lead">
            Fresh, sustainable, and pesticide-free farming for a healthier tomorrow.
          </p>
           <Link to="/about" className="btn btn-success mt-3">
              HYDROBLOOM
            </Link>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container py-5">
        <div className="row align-items-center">
          <div className="col">
            <h2 className="fw-bold">About Us</h2>
            <p className="text-dark">
              At GreenGrow, we are committed to building a sustainable future
              through hydroponic farming. Using advanced techniques, we grow
              fresh produce with 90% less water, ensuring quality and
              eco-friendliness.
            </p>
            <Link to="/about" className="btn btn-success mt-3">
              Discover More
            </Link>
          </div>
          
        </div>
      </section>

      {/* Highlights Section */}
      <section className="bg-light py-5">
        <div className="container text-center">
          <h2 className="fw-bold mb-4">Why Choose Hydroponics?</h2>
          <div className="row g-4">
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="fw-bold">💧 Water Saving</h5>
                  <p className="text-muted">
                    Uses 90% less water than traditional farming.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="fw-bold">🌿 Pesticide-Free</h5>
                  <p className="text-muted">
                    Healthy produce grown without harmful chemicals.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body">
                  <h5 className="fw-bold">⚡ Smart Technology</h5>
                  <p className="text-muted">
                    AI & IoT-driven monitoring for optimal plant growth.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Preview Section */}
      <section className="container py-5">
        <div className="text-center mb-5">
          <h2 className="fw-bold">Latest From Our Blog</h2>
          <p className="text-muted">Insights and tips on hydroponic farming.</p>
        </div>
        <div className="row g-4">
          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              
              <div className="card-body">
                <h5 className="fw-bold">Benefits of Hydroponics</h5>
                <p className="text-muted">
                  Learn why hydroponics is the future of farming.
                </p>
                <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
              
              <div className="card-body">
                <h5 className="fw-bold">Getting Started</h5>
                <p className="text-muted">
                  Beginner’s guide to hydroponic gardening at home.
                </p>
               <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card shadow-sm h-100 border-0">
            
              <div className="card-body">
                <h5 className="fw-bold">Farm-to-Table</h5>
                <p className="text-muted">
                  How we deliver fresh produce straight from our farm.
                </p>
                 <Link to="/blog" className="btn btn-success">
                  Read More
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

 
    <section className="container py-5">
      {/* Stats Section */}
      <div className="row text-center mb-5">
        <div className="col-md-3">
          <h2 className="fw-bold text-success">90%</h2>
          <p className="text-dark">Water Saved</p>
        </div>
        <div className="col-md-3">
          <h2 className="fw-bold text-success">100%</h2>
          <p className="text-dark">Pesticide-Free</p>
        </div>
        <div className="col-md-3">
          <h2 className="fw-bold text-success">30%</h2>
          <p className="text-dark">Faster Growth</p>
        </div>
        <div className="col-md-3">
          <h2 className="fw-bold text-success">365</h2>
          <p className="text-dark">Days of Fresh Produce</p>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="row justify-content-center">
        <div className="col-md-8">
          <h2 className="fw-bold text-center mb-4">Frequently Asked Questions</h2>
          <div className="accordion" id="faqAccordion">
            {faqs.map((faq, index) => (
              <div className="accordion-item mb-3 border-0 shadow-sm" key={index}>
                <h2 className="accordion-header">
                  <button
                    className={`accordion-button ${openIndex === index ? "" : "collapsed"}`}
                    type="button"
                    onClick={() => setOpenIndex(openIndex === index ? null : index)}
                  >
                    {faq.q}
                  </button>
                </h2>
                <div
                  className={`accordion-collapse collapse ${openIndex === index ? "show" : ""}`}
                >
                  <div className="accordion-body text-dark">{faq.a}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  

    <section className="py-5" style={{ backgroundColor: "#e9f7e9" }}>
      <div className="container text-center">
        <h2 className="fw-bold mb-5">Our Guarantee</h2>
        <div className="row g-4">
          {guarantees.map((item, index) => (
            <div className="col-md-3" key={index}>
              {item.icon}
              <h5 className="fw-bold">{item.title}</h5>
              <p className="text-muted">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

      {/* CTA Section */}
      <section className="bg-success text-white text-center py-5">
        <div className="container">
          <h2 className="fw-bold">Join the Green Revolution</h2>
          <p className="lead">
            Start your journey with hydroponics and enjoy healthier living.
          </p>
          <Link to="/contact" className="btn btn-light btn-lg mt-3">
            Contact Us
          </Link>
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
                  
                  export default Home;
                  