import "./index.css";

function App() {
  return (
    <div className="app">
      <header className="hero">
        <h1>🚀 My React Website</h1>
        <p>
          This website is built with React and is ready to deploy on Vercel.
        </p>
        <button>Get Started</button>
      </header>

      <section className="cards">
        <div className="card">
          <h2>⚡ Fast</h2>
          <p>Powered by React and Vite.</p>
        </div>

        <div className="card">
          <h2>🎨 Modern</h2>
          <p>Responsive design with clean UI.</p>
        </div>

        <div className="card">
          <h2>☁️ Deploy</h2>
          <p>Works perfectly on Vercel.</p>
        </div>
      </section>

      <footer>
        <p>© 2026 My React Website</p>
      </footer>
    </div>
  );
}

export default App;