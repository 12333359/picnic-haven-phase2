import parkImage from '../assets/park-image.jpg';

function About() {
  return (
    <div className="about-page">
      <h2>🌿 About Picnic Haven</h2>
      
      {/* USE THE IMAGE HERE */}
      <img src={parkImage} alt="Picnic park" className="about-image" />
      
      <div className="about-content">
        <div className="about-text">
          <h3>Our Story</h3>
          <p>Picnic Haven was founded in 2020 with a simple mission: to provide beautiful, clean, and affordable picnic spots for families and friends. What started as a single location has now grown into 5 stunning parks across the city.</p>
          
          <h3>What We Offer</h3>
          <ul>
            <li>🏞️ Beautiful nature spots with scenic views</li>
            <li>🧺 Clean and well-maintained picnic areas</li>
            <li>🔥 BBQ grills and fire pits</li>
            <li>👨‍👩‍👧‍👦 Children's playgrounds</li>
            <li>🚗 Free parking on site</li>
            <li>🍔 Food trucks on weekends</li>
          </ul>
          
          <h3>Our Hours</h3>
          <p>Monday - Friday: 8:00 AM - 8:00 PM<br />
          Saturday - Sunday: 7:00 AM - 9:00 PM</p>
          
          <h3>Location</h3>
          <p>123 Nature Park Road, Green City<br />
          Just 15 minutes from downtown</p>
        </div>
      </div>
    </div>
  );
}

export default About;