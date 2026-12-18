import { FiGithub, FiMail, FiHeart } from "react-icons/fi";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="footer-brand">
          <h3>MERN Quiz</h3>
          <p>Test your knowledge, track your progress, climb the leaderboard.</p>
        </div>

        <div className="footer-links">
          <a href="/login">Login</a>
          <a href="/register">Register</a>
          <a href="/leaderboard">Leaderboard</a>
        </div>

        <div className="footer-social">
          <a href="#" aria-label="GitHub"><FiGithub /></a>
          <a href="#" aria-label="Email"><FiMail /></a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          &copy; {year} MERN Quiz. Made with <FiHeart className="heart-icon" /> for curious minds.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
