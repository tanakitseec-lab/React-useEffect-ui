import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState("");

  // ทำงานเมื่อเปิดหน้าเว็บ
  useEffect(() => {
    console.log("Component Mounted");
  }, []);

  // ทำงานทุกครั้งที่ count เปลี่ยน
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // แสดงเวลาปัจจุบัน
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toLocaleTimeString());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <div className="card">
        <h1> </h1>

        <h2>Counter</h2>
        <p className="count">{count}</p>

        <div className="buttons">
          <button onClick={() => setCount(count + 1)}>➕ เพิ่ม</button>
          <button onClick={() => setCount(count - 1)}>➖ ลด</button>
          <button onClick={() => setCount(0)}>🔄 รีเซ็ต</button>
        </div>

        <hr />

        <h2>Current Time</h2>
        <p>{time}</p>
      </div>
    </div>
  );
}

export default App;