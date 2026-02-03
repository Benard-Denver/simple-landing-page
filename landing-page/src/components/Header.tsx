const Header = () => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        padding: "0 100px",
        backgroundColor: "#083120",
        color: "white",
        alignItems: "center",
        borderBottom: "1px solid #f5deb3",
      }}
    >
      <h2>INSURANCE</h2>
      <div style={{ display: "flex", gap: "35px", alignItems: "center" }}>
        <a href="./">Home</a>
        <a
          href="https://getbootstrap.com/docs/5.0/getting-started/download/"
          target="_blank"
        >
          Service
        </a>
        <a href="https://www.youtube.com" target="_blank">
          Insurance Services
        </a>
        <div>
          <button id="sign-in">Sign In</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
