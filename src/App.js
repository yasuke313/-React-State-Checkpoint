import React, { Component } from "react";

// Inline styles — kept simple and plain on purpose
const styles = {
  page: {
    minHeight: "100vh",
    backgroundColor: "#f5f5f5",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Georgia, serif",
    padding: "40px 20px",
  },
  heading: {
    fontSize: "1.6rem",
    marginBottom: "8px",
    color: "#222",
    fontWeight: "normal",
  },
  timer: {
    fontSize: "0.9rem",
    color: "#888",
    marginBottom: "28px",
  },
  button: {
    padding: "10px 28px",
    fontSize: "0.95rem",
    backgroundColor: "#222",
    color: "#fff",
    border: "none",
    borderRadius: "4px",
    cursor: "pointer",
    marginBottom: "36px",
    letterSpacing: "0.5px",
  },
  card: {
    backgroundColor: "#fff",
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "32px",
    maxWidth: "400px",
    width: "100%",
    textAlign: "center",
    boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
  },
  avatar: {
    width: "110px",
    height: "110px",
    borderRadius: "50%",
    objectFit: "cover",
    marginBottom: "16px",
    border: "3px solid #eee",
  },
  name: {
    fontSize: "1.3rem",
    fontWeight: "bold",
    color: "#111",
    marginBottom: "4px",
  },
  profession: {
    fontSize: "0.85rem",
    color: "#888",
    textTransform: "uppercase",
    letterSpacing: "1px",
    marginBottom: "16px",
  },
  bio: {
    fontSize: "0.95rem",
    color: "#444",
    lineHeight: "1.6",
  },
};

class App extends Component {
  constructor(props) {
    super(props);

    // --- STATE ---
    // 'person' holds the profile data we want to display
    // 'show' controls whether the profile card is visible
    // 'secondsSinceMount' tracks how many seconds have passed since the component mounted
    this.state = {
      person: {
        fullName: "Marie Curie",
        bio: "A physicist and chemist who conducted pioneering research on radioactivity. She was the first woman to win a Nobel Prize and the only person to win Nobel Prizes in two different sciences.",
        imgSrc: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Marie_Curie_c1920.jpg/440px-Marie_Curie_c1920.jpg",
        profession: "Physicist & Chemist",
      },
      show: false,
      secondsSinceMount: 0,
    };

    // We store the interval ID here so we can clear it on unmount
    this.intervalId = null;
  }

  // --- LIFECYCLE: componentDidMount ---
  // Runs once, right after the component appears on the screen.
  // We start a timer here that increments every second.
  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        secondsSinceMount: prevState.secondsSinceMount + 1,
      }));
    }, 1000);
  }

  // --- LIFECYCLE: componentWillUnmount ---
  // Runs just before the component is removed from the screen.
  // We MUST clear the interval here to avoid memory leaks.
  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  // --- TOGGLE HANDLER ---
  // Flips the 'show' boolean between true and false each time the button is clicked
  toggleShow = () => {
    this.setState((prevState) => ({ show: !prevState.show }));
  };

  render() {
    // Destructure state values for cleaner JSX below
    const { person, show, secondsSinceMount } = this.state;
    const { fullName, bio, imgSrc, profession } = person;

    return (
      <div style={styles.page}>

        <h1 style={styles.heading}>Profile Card</h1>

        {/* Timer — updates every second using the setInterval lifecycle hook */}
        <p style={styles.timer}>
          ⏱ Component mounted {secondsSinceMount}s ago
        </p>

        {/* Button toggles the 'show' state on each click */}
        <button style={styles.button} onClick={this.toggleShow}>
          {show ? "Hide Profile" : "Show Profile"}
        </button>

        {/* Conditionally render the profile card only when show === true */}
        {show && (
          <div style={styles.card}>
            <img src={imgSrc} alt={fullName} style={styles.avatar} />
            <div style={styles.name}>{fullName}</div>
            <div style={styles.profession}>{profession}</div>
            <p style={styles.bio}>{bio}</p>
          </div>
        )}

      </div>
    );
  }
}

export default App;
