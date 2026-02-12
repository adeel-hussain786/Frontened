import "./ReplyMonitor.css";

function ReplyMonitor() {
  return (
    <div className="reply-container">

      {/* LEFT SIDE */}
      <div className="reply-list card">
        <h3>Reply Monitor</h3>

        <div className="user">John Smith</div>
        <div className="user">Lisa Wong</div>
        <div className="user">Michael Lee</div>
        <div className="user">Sarah Parker</div>
      </div>

      {/* RIGHT SIDE */}
      <div className="chat-box card">
        <h3>Reply Monitor</h3>

        <div className="message left-msg">
          Hi, how much is the watch?
        </div>

        <div className="message right-msg">
          Our sports watch is $599 with 1-year warranty!
        </div>

        <input placeholder="Type a message..." />
      </div>

    </div>
  );
}

export default ReplyMonitor;
