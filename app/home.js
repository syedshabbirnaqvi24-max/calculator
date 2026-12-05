"use client";

import { useState } from "react";

export default function Home() {


  const [dark, setDark] = useState(false);

  const [value, setValue] = useState("0");

  return (
    <div>
      <button onClick={() => setDark(!dark)}>
        {dark ? "Light" : "Dark"}
      </button>
    </div>
  );
}