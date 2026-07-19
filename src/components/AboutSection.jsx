/* ============================================
   AboutSection.jsx - About Us Section for Homepage
   ============================================ */

import React from 'react';
import '../styles/AboutSection.css';

function AboutSection() {
  return (
    <section id="about" className="about-section page-container">
      <div className="about-header">
        <h2>About Our Bakery</h2>
        <p>Discover the passion and tradition behind every bite.</p>
      </div>

      <div className="about-container">

        {/* Container 1: Our History */}
        <div className="about-row">
          <div className="about-image-wrapper">
            <img
              src="https://imgs.search.brave.com/6nl6jkwK8p-i4HOKzLiLlLaQasDkMs3aQgFgIlFVng4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzAxLzk0LzY3LzQ2/LzM2MF9GXzE5NDY3/NDYwNF9sakxIZWpp/U0x1YnpFcnZwS1Fs/ZUxwdHo4UlRBc3BJ/VC5qcGc"
              alt="Our History"
              className="about-image"
            />
          </div>
          <div className="about-text">
            <h3>Our History</h3>
            <p>
              Established in 1995, our bakery started as a small family-owned shop with a simple mission:
              to bring the authentic taste of European artisan breads to our local community. Over the years,
              we have grown, but our commitment to traditional baking methods remains unchanged.
            </p>
          </div>
        </div>

        {/* Container 2: Quality Ingredients (Reversed Layout) */}
        <div className="about-row reverse">
          <div className="about-image-wrapper">
            <img
              src="https://imgs.search.brave.com/ZrUH7gwr4ZymFfbdxR_0DdjF85yOgzCT1RZLyuV7Q64/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTQw/NTM4MzY3MS9waG90/by9iYWtlcnktaXRl/bXMtYW5kLWluZ3Jl/ZGllbnRzLWJhY2tn/cm91bmQuanBnP3M9/NjEyeDYxMiZ3PTAm/az0yMCZjPWswVGFQ/Um1jMWp1RTQ5OUht/bHN3R2lKcDBFTEwy/eUlKQmNkbFdod243/OG89"
              alt="Quality Ingredients"
              className="about-image"
            />
          </div>
          <div className="about-text">
            <h3>Finest Ingredients</h3>
            <p>
              We believe that great pastries start with great ingredients. That's why we source organic flour,
              farm-fresh eggs, and rich, premium butter. No artificial preservatives or flavorings—just pure,
              wholesome ingredients that you can taste in every bite.
            </p>
          </div>
        </div>

        {/* Container 3: Our Master Bakers */}
        <div className="about-row">
          <div className="about-image-wrapper">
            <img
              src="https://imgs.search.brave.com/o_6aSEzfvRyYvl69lpiMwwM-rDf5JxP1dpiTMrXwlBc/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMucGV4ZWxzLmNv/bS9waG90b3MvNzk2/NjQ5My9wZXhlbHMt/cGhvdG8tNzk2NjQ5/My5qcGVnP2F1dG89/Y29tcHJlc3MmY3M9/dGlueXNyZ2ImZHBy/PTEmdz01MDA"
              alt="Our Master Bakers"
              className="about-image"
            />
          </div>
          <div className="about-text">
            <h3>Our Master Bakers</h3>
            <p>
              Baking is an art, and our team of master bakers are true artists. Waking up before dawn every day,
              they pour their heart and soul into kneading, shaping, and baking to ensure that you get the freshest,
              most delicious baked goods every morning.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

export default AboutSection;
