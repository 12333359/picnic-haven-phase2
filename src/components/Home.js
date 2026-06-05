import parkImage from '../assets/images.jpg';

function Home() {
  return (
    <div>
      {/* FLEX CONTAINER - puts image and text side by side */}
      <div className="flex-container">
        <div className="hero-image">
          <img src={parkImage} alt="Picnic park" />
          <div className="hero-text">
            <h2>Welcome to Picnic Haven</h2>
          </div>
        </div>

        <div className="why-choose-us">
          <h3>🌳 Why Choose Us?</h3>
          <p>We offer clean, beautiful, and peaceful picnic spots for families and friends. Perfect for weekend getaways, birthdays, or just relaxing in nature.</p>
        </div>
      </div>

      <p className="under-text">Bring your family. Bring your food. Enjoy nature.</p>
    </div>
  );
}

export default Home;
