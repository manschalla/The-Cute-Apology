import { useState } from "react";

export default function App() {
  const [step, setStep] = useState(0);
  const [forgiven, setForgiven] = useState(false);

  const [buttonStyle, setButtonStyle] = useState({
    position: "relative",
  });

  const steps = [
    {
      message:
        "Maaf kardo mere Raviteja 😭 mai Prabhas ko chod dungi... Sorry Chhod* dungi 🤭",

      gif:
        "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExMzhoczJ2b3QyaW53dm51Y2M1ZzJqZ2xycmQ0NDYwNzVwbzNidWE2OCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/CsEdcfhhmotMaj45lJ/giphy.gif",

      background: "#000000",

      textColor: "#ffffff",
    },

    {
      message:
        "Sorry na Geetu... iss baar Hanle le chalungi tere birthday pe and fulfill the fantasy 🙈 Milkyway dekhne ka!🤭",

      gif:
        "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExbnlxc3c4ajR0d3Fyb3U2NnQ5NjN5bXMxN2NidzBieWs1emx2ajRtdiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/14u2ZI1XhkoZCU/giphy.gif",

      background: "#000000",

      textColor: "#ffffff",
    },

    {
      message:
        "Maan bhi jaao na mere Prod ka Hero🙏🏽🙏🏽🙏🏽 merko isse zyada coding nhi aati😭😭😭",

      gif:
        "https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExeHB5YWp0b3NrZnhzMXp2Zmw4YTRtNDJreTg1bWJqODhtajlsdTA2cSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/Uj7awuzbWbImLlG2k0/giphy.gif",

      background: "#5f555b",

      textColor: "#ffffff",
    },
  ];

  const moveButton = () => {
    const x = Math.random() * (window.innerWidth - 250);
    const y = Math.random() * (window.innerHeight - 100);

    setButtonStyle({
      position: "absolute",
      left: `${x}px`,
      top: `${y}px`,
      transition: "0.15s ease",
    });
  };

  const handleNoButton = () => {
    if (step < steps.length) {
      setStep(step + 1);
    }
  };

  if (forgiven) {
    return (
      <div
        style={{
          ...styles.page,
          background: "#bc8573",
          color: "black",
        }}
      >
        <h1
          style={{
            ...styles.title,
            color: "black",
          }}
        >
          Yayyy finally❤️❤️
        </h1>

        <img
          src="https://media0.giphy.com/media/v1.Y2lkPTc5MGI3NjExNXNuYTBmMDlkeGtjOW92M2hvdGYwenZwbGlwYzFuZzM0YWx0dmtxZyZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/VbKLOdvCxBFNZpYvhL/giphy.gif"
          alt="yay"
          style={styles.gif}
        />

        <button
          style={styles.greenButton}
          onClick={() => window.location.reload()}
        >
          Phir se manaana hai? 😌
        </button>
      </div>
    );
  }

  const currentStep = steps[step - 1];

  return (
    <div
      style={{
        ...styles.page,

        background:
          step === 0
            ? "#0f2140"
            : currentStep.background,
      }}
    >
      <h1
        style={{
          ...styles.title,
          color:
            step === 0
              ? "white"
              : currentStep.textColor,
        }}
      >
        {step === 0
          ? "I was too much in my head and couldn't read your pov right. My bad🙈 I'm sorry"
          : currentStep.message}
      </h1>

      <img
        src={
          step === 0
            ? "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExNWZycnV2cHliNzdpN2w4M3A2ZjZ0aHByZjR2aHF5eWkzZzRhbTkzaSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/OFVQgsva9qEtC5jCLp/giphy.gif"
            : currentStep.gif
        }
        alt="gif"
        style={styles.gif}
      />

      <div style={styles.buttonContainer}>
        <button
          style={styles.greenButton}
          onClick={() => setForgiven(true)}
        >
          Accha thik hai maan gaya 😌
        </button>

        <button
          style={{
            ...styles.redButton,
            ...(step >= steps.length ? buttonStyle : {}),
          }}
          onMouseMove={
            step >= steps.length
              ? moveButton
              : null
          }
          onClick={
            step >= steps.length
              ? null
              : handleNoButton
          }
        >
          Mai nhi maanunga 😤
        </button>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    textAlign: "center",
    padding: "20px",
    fontFamily: "Arial",
    overflow: "hidden",
  },

  title: {
    fontSize: "34px",
    maxWidth: "800px",
    marginBottom: "30px",
    lineHeight: "1.4",
  },

  gif: {
    width: "320px",
    borderRadius: "20px",
    marginBottom: "30px",
  },

  buttonContainer: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
    justifyContent: "center",
  },

  greenButton: {
    padding: "15px 25px",
    border: "none",
    borderRadius: "12px",
    background: "#28a745",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
  },

  redButton: {
    padding: "15px 25px",
    border: "none",
    borderRadius: "12px",
    background: "#dc3545",
    color: "white",
    fontSize: "18px",
    cursor: "pointer",
  },
};