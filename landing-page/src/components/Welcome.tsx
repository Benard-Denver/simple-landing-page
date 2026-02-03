// import picture from './assets/pngwing.com(1).png';
import picture from "../assets/images/old-farts.png";

const Welcome = () => {
  return (
    <div
      className="container"
      style={{
        display: "flex",
        flexDirection: "row",
        gap: "50px",
        padding: "10px 50px",
        color: "white",
        alignItems: "center",
      }}
    >
      <div
        className="intro-text"
        style={{
          display: "flex",
          flexDirection: "column",
          flexWrap: "wrap",
          padding: "0 40px",
        }}
      >
        <h1 style={{ fontSize: "40px", margin: "0px" }}>
          Are You Covered? <br />
          Home, Life, & <br />
          Auto Insurance.
        </h1>
        <p>
          Proin eget tortor risus. Praesent sapien massa, convallis a
          pellentesque nec, egestas non nisi. Donec rutrum congue leo eget
          malesuada.
        </p>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "10px",
            padding: "50px 0px",
          }}
        >
          <button id="get-started">GET STARTED</button>
          <button id="watch-video" >WATCH THE VIDEO</button>
        </div>
      </div>
      <div className="image-container">
        <img src={picture} style={{ width: "400px", height: "600px" }} />
      </div>
    </div>
  );
};

export default Welcome;
