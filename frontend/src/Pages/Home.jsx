import { Link } from "react-router-dom";
import { FiZap, FiBarChart2, FiAward } from "react-icons/fi";

import Navbar from "../Components/Navbar";
import heroImage from "../assets/hero.png";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <div className="hero-content">
          <div className="hero-text fade-in">
            <h1>Learn Faster. Compete Smarter.</h1>

            <p>
              Challenge yourself with fun, timed quizzes across every topic,
              track your progress, and climb the leaderboard.
            </p>

            <Link to="/login">
              <button className="start-btn">Start Quiz</button>
            </Link>
          </div>

          <div className="hero-image slide-up">
            <img src={heroImage} alt="Student taking an online quiz" />
          </div>
        </div>

        <div className="hero-features">
          <div className="hero-feature">
            <FiZap />
            <h4>Timed Challenges</h4>
            <p>Race the clock across dozens of categories.</p>
          </div>

          <div className="hero-feature">
            <FiBarChart2 />
            <h4>Track Progress</h4>
            <p>See your scores and history in one place.</p>
          </div>

          <div className="hero-feature">
            <FiAward />
            <h4>Leaderboard</h4>
            <p>Compete with others and climb the ranks.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;
