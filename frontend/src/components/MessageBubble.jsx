export default function MessageBubble({ message, isMine }) {
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`message-row ${isMine ? "mine" : "theirs"}`}>
      <div className={`message-bubble ${isMine ? "mine" : "theirs"}`}>
        <div className="message-content">{message.content}</div>
        <div className="message-time">{time}</div>
      </div>
    </div>
  );
}
