import { Link } from 'react-router-dom';
import './LandingPage.css';

function LandingPage() {
  return (
    <div className="landing-container">
      <div className="overlay">
        <h1>Paradise Nursery</h1>
        <p>Bringing nature closer to home — discover our collection of air-purifying and aromatic houseplants.</p>
        <Link to="/products" className="btn">Get Started</Link>
      </div>
    </div>
  );
}

export default LandingPage;
