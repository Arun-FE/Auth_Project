import Header from "../components/Header";
import "./Home.css";

const Home = () => {
  return (
    <>
      <Header />

      <div className="home-container">
        <h1 className="home-title">Welcome to Auth Project</h1>
        <p className="home-subtext">
          This is a protected home page. Only logged-in users can access this.
        </p>

        <div className="home-cards">
          <div className="card">
            <h2>Secure Login</h2>
            <p>We protect user data through authentication.</p>
          </div>

          <div className="card">
            <h2>Protected Routes</h2>
            <p>Unauthorized users cannot access private pages.</p>
          </div>

          <div className="card">
            <h2>User Dashboard</h2>
            <p>Track and manage your account details safely.</p>
          </div>
        </div>

        <button className="cta-btn">Explore Dashboard</button>
      </div>
    </>
  );
};

export default Home;
