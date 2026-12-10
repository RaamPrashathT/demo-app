import "./App.css";

declare global {
  interface Window {
    APP_CONFIG?: Record<string, string>;
  }
}

export default function App() {
  const config = window.APP_CONFIG ?? {};
  return (
    <main style={{ fontFamily: "system-ui", maxWidth: 560, margin: "4rem auto" }}>
      <h1>Demo App</h1>
      <p>Deployed by the Deployment Platform.</p>
      <h2>Runtime settings (from /config.js)</h2>
      <pre>{JSON.stringify(config, null, 2)}</pre>
    </main>
  );
}
