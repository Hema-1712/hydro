import React, { useEffect , useState} from 'react';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import { FaShoppingCart } from "react-icons/fa";
import { FaLeaf, FaSeedling, FaShoppingBasket } from "react-icons/fa";
import image1 from '../assets/images/f1.webp';
import image2 from '../assets/images/f2.webp';
import image3 from '../assets/images/f3.webp';
import image4 from '../assets/images/f4.webp';
import image5 from '../assets/images/f5.webp';
import image6 from '../assets/images/f6.webp';
import image7 from '../assets/images/f7.webp';
import image8 from '../assets/images/f8.webp';
import image9 from '../assets/images/f9.webp';
import image10 from '../assets/images/f1o.webp';
import image11
from '../assets/images/f11.webp';
import { FaPercent, FaGift, FaTags } from "react-icons/fa";

import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
function Shop() {
  useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
   const products = [
    {
      id: 1,
      name: "Organic Cucumber",
      price: "₹120",
      img: image2
    },
    {
      id: 2,
      name: "Cherry Tomatoes",
      price: "₹150",
      img:image1
    },
    {
      id: 3,
      name: "Capsicum",
      price: "₹90",
      img: image3
    },
    {
      id: 4,
      name: "Fresh Spinach",
      price: "₹60",
      img:image4
    },
    {
      id: 5,
      name: "Organic Cabbage",
      price: "₹80",
      img:image5
    },{
      id: 6,
      name: "Fresh Veg Combo",
      price: "₹280",
      img:image6
    },{
      id: 7,
      name: "Fresh Mushroom",
      price: "₹70",
      img:image7
    },{
      id: 8,
      name: "Fresh Lettice",
      price: "₹90",
      img:image8
    },{
      id: 9,
      name: "Organic Potato",
      price: "₹120",
      img:image9
    },{
      id:10,
      name: "Baby Sweetcorn",
      price: "₹80",
      img:image10
    },{
      id: 11,
      name: "Organic Onion",
      price: "₹110",
      img:image11
    }
  ];
  const plans = [
    {
      icon: <FaLeaf size={40} className="text-success mb-3" />,
      title: "Starter Plan",
      price: "₹499 / month",
      features: ["Weekly delivery", "2 types of veggies", "Free shipping"],
    },
    {
      icon: <FaSeedling size={40} className="text-success mb-3" />,
      title: "Family Plan",
      price: "₹999 / month",
      features: [
        "Bi-weekly delivery",
        "4 types of veggies",
        "Nutrient-rich produce",
        "Free shipping",
      ],
      highlight: true,
    },
    {
      icon: <FaShoppingBasket size={40} className="text-success mb-3" />,
      title: "Premium Plan",
      price: "₹1499 / month",
      features: [
        "Weekly delivery",
        "6+ types of veggies",
        "Custom harvest choice",
        "Priority support",
      ],
    },
  ];
   const offers = [
    {
      icon: <FaPercent size={40} className="text-success mb-3" />,
      title: "Flat 20% Off",
      desc: "Get 20% off on your first subscription order.",
      badge: "Limited Time",
    },
    {
      icon: <FaGift size={40} className="text-success mb-3" />,
      title: "Free Basket",
      desc: "Get a free veggie basket on orders above ₹999.",
      badge: "Special Deal",
    },
    {
      icon: <FaTags size={40} className="text-success mb-3" />,
      title: "Weekly Combo",
      desc: "Buy 2 family plans, get 1 starter plan free.",
      badge: "Hot Offer",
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
     

 

    <section className="py-5">
      <div className="container">
        {/* Title */}
        <div className="text-center mb-5">
          <h2 className="fw-bold">Our Shop</h2>
          <p className="text-dark">
            Explore our fresh, organic hydroponic produce.
          </p>
        </div>

        {/* Products Grid */}
        <div className="row g-4">
          {products.map((product) => (
            <div className="col-md-3 col-sm-6" key={product.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={product.img}
                  className="card-img-top"
                  alt={product.name}
                />
                <div className="card-body text-center">
                  <h5 className="card-title fw-bold">{product.name}</h5>
                  <p className="card-text text-success">{product.price}</p>
                  <button className="btn btn-success">
                    <FaShoppingCart className="me-2" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 


  

    <section className="py-5" style={{ backgroundColor: "#f4fff4" }}>
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Our Plans</h2>
        <p className="text-muted mb-5">
          Choose the best plan for your healthy lifestyle.
        </p>
        <div className="row g-4">
          {plans.map((plan, index) => (
            <div className="col-md-4" key={index}>
              <div
                className={`card h-100 shadow-sm ${
                  plan.highlight ? "border-success border-2" : ""
                }`}
              >
                <div className="card-body text-center">
                  {plan.icon}
                  <h4 className="fw-bold">{plan.title}</h4>
                  <h5 className="text-success mb-3">{plan.price}</h5>
                  <ul className="list-unstyled text-muted">
                    {plan.features.map((f, i) => (
                      <li key={i}>✅ {f}</li>
                    ))}
                  </ul>
                  <button className="btn btn-success mt-3">
                    Choose Plan
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
 


 
    <section className="py-5 bg-light">
      <div className="container text-center">
        <h2 className="fw-bold mb-4">Special Offers</h2>
        <p className="text-muted mb-5">
          Grab these exclusive deals and enjoy fresh, organic produce at the best prices!
        </p>

        <div className="row g-4">
          {offers.map((offer, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body">
                  <div className="mb-3">{offer.icon}</div>
                  <h5 className="fw-bold">{offer.title}</h5>
                  <span className="badge bg-success mb-2">{offer.badge}</span>
                  <p className="text-muted">{offer.desc}</p>
                  <button className="btn btn-outline-success">Claim Offer</button>
                </div>
              </div>
            </div>
          ))}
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
                  
                  export default Shop;
