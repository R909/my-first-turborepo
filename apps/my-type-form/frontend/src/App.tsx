"use client";
import { useEffect, useState } from "react";
import { trpcClient } from "./api/trpc";

function App() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    trpcClient.msg.query().then((result) => {
      setMessage(result.message);
    });
  }, []);

  return <h1>{message}</h1>;
}

export default App;