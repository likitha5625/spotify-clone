const AuthLayout = ({ title, subtitle, children }) => {
  return (
    <main className="auth-page">
      <section className="auth-brand">
        <div className="brand-mark">S</div>
        <p className="eyebrow">Spotify Clone</p>
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </section>

      <section className="auth-panel">{children}</section>
    </main>
  );
};

export default AuthLayout;
