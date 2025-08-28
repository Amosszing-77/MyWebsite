import React, { useState } from "react";
import { IoMenu } from "react-icons/io5";
import { FaHome } from "react-icons/fa";
import { FcAbout } from "react-icons/fc";
import { MdContactPhone } from "react-icons/md";
import "./App.css";

function App() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <div className="App">
      {/* Navigation Bar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="nav-logo">Your Logo</div>
          <ul className={`nav-menu ${isOpen ? "active" : ""}`}>
            <li className="nav-item">
              <a href="#home" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <FaHome />
                </span>
                Home
              </a>
            </li>
            <li className="nav-item">
              <a href="#about" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <FcAbout />
                </span>
                About
              </a>
            </li>
            <li className="nav-item">
              <a href="#contact" className="nav-link" onClick={closeMenu}>
                <span className="nav-icon">
                  <MdContactPhone />
                </span>
                Contact
              </a>
            </li>
          </ul>
          <div
            className={`nav-toggle ${isOpen ? "active" : ""}`}
            onClick={toggleMenu}
          >
            <IoMenu />
          </div>
        </div>
      </nav>

      {/* Hero Section with Video Background */}
      <section id="home" className="hero-section">
        <div className="video-container">
          <video autoPlay loop muted playsInline className="video-background">
            <source src="/s.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
        <div className="hero-content">
          <h1>Welcome to Our Website</h1>
          <p>Experience something amazing</p>
          <button className="cta-button">Get Started</button>
        </div>
      </section>

      {/* Other Sections */}
      <section id="about" className="aboutSection">
        <div className="aboutTitle">
          <h1>This is about Title</h1>

          <h3>
            Lorem ipsum dolor sit amet consectetur, adipisicing elit. Aliquid
            facere dicta fuga? Deserunt deleniti nostrum veritatis quos
            voluptates? Inventore est tempora omnis commodi totam nulla quam
            perferendis nihil sit sunt laborum corporis dolor delectus voluptas
            quidem eligendi, sapiente repudiandae? Laboriosam et iusto minima
            qui magnam porro temporibus veniam totam? Ducimus.
          </h3>
        </div>

        <div className="aboutInfo">
          <div className="left">
            <div className="imageContainer">
              <img
                src="https://i.pinimg.com/736x/6c/5f/e9/6c5fe978a09753b4d5bf414360278660.jpg"
                alt=""
              />
            </div>
          </div>

          <div className="right">
            <div className="rightText">
              <h1>
                Lorem ipsum dolor sit amet, consectetur adipisicing elit.
                Quaerat, quis.
              </h1>

              <h4>
                Lorem, ipsum dolor sit amet consectetur adipisicing elit. Quia
                libero pariatur dicta quo placeat, error qui aperiam sit,
                expedita deserunt ut consequuntur quidem modi quisquam minus
                corrupti eveniet sapiente molestias architecto laudantium?
                Officia repudiandae aliquid autem maxime itaque consequuntur a
                corporis. Recusandae nisi nostrum provident modi tempora? Qui
                minima, hic vitae veniam impedit ea, pariatur error sequi
                similique cum laborum repellendus cumque rem aut exercitationem
                sint esse nobis officiis placeat accusantium, fugit harum. Nulla
                repellat id et libero veniam aut excepturi, doloremque
                accusantium fugit asperiores quod laboriosam, magnam labore?
                Dolore labore autem, nobis inventore iure omnis tempore
                veritatis dolores. Sit.
              </h4>
            </div>

            <div className="rightCard">
              <div className="card">
                <img
                  src="https://i.pinimg.com/736x/53/f4/1d/53f41d50b0ff5a894ccaafc9889efe28.jpg"
                  alt=""
                />

                <h1>Card One</h1>
              </div>

              <div className="card">
                <img
                  src="https://i.pinimg.com/736x/89/b2/1d/89b21d3e4ef9b1c2339217e2e2ffb1fe.jpg"
                  alt=""
                />

                <h1>Card Two</h1>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <h1>Contact Section</h1>
        <p>Get in touch with us.</p>
      </section>
    </div>
  );
}

export default App;
