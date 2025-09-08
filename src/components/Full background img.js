
import React from "react";
import "./background.css";

const App = () => {
  const scrollToSection = () => {
    const nextSection = document.getElementById("next-section");
    nextSection.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div>
      {/* Full-page background section */}
      <section className="landing">
        <h1 className="heading">Welcome to My Website</h1>
        <button className="scroll-button" onClick={scrollToSection}>
          Scroll Down
        </button>
      </section>

      {/* Next section */}
      <section className="content" id="next-section">
        <h2>About Us</h2>
        <p>This is the next section of the page.</p>
      </section>
    </div>
  );
};

export default App;
