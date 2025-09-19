import React from "react";

const ChatbotPage = () => {
  return (
    <div style={styles.container}>
      <iframe
        src="http://localhost:3001"
        style={styles.iframe}
        title="Chatbot"
      ></iframe>
    </div>
  );
};

const styles = {
  container: {
    width: "100%",
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#f8f8f8",
  },
  iframe: {
    width: "80%",
    height: "80vh",
    border: "2px solid #ccc",
    borderRadius: "10px",
  },
};

export default ChatbotPage;
