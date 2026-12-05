
"use client";

import { useState } from "react";

export default function Home() {
  const [dark, setDark] = useState(false);
  const [value, setValue] = useState("0");

  const buttons = [
    "AC", "+/-", "%", "÷",
    "7", "8", "9", "×",
    "4", "5", "6", "-",
    "1", "2", "3", "+",
    "0", ".", "DEL", "="
  ];

  const handleClick = (btn) => {
    if (btn === "AC") {
      setValue("0");
    } else if (btn === "DEL") {
      setValue(value.length > 1 ? value.slice(0, -1) : "0");
    } else if (btn === "=") {
      try {
        const expression = value
          .replace(/×/g, "*")
          .replace(/÷/g, "/");

        if (!/^[0-9+\-*/.() ]+$/.test(expression)) return;

        const result = Function(`"use strict"; return (${expression})`)();

        setValue(Number.isFinite(result) ? String(result) : "Error");
      } catch {
        setValue("Error");
      }
    } else if (btn === "+/-") {
      setValue(value.startsWith("-") ? value.slice(1) : "-" + value);
    } else if (btn === "%") {
      setValue(String(Number(value) / 100));
    } else {
      setValue(value === "0" || value === "Error" ? btn : value + btn);
    }
  };

  return (
    <div className={`${dark ? "bg-gray-950 text-white" : "bg-gray-100 text-gray-900"} min-h-screen flex items-center justify-center transition-colors duration-300 p-4`}>

      <div className={`${dark ? "bg-gray-900" : "bg-white"} w-full max-w-sm rounded-3xl p-6 shadow-2xl`}>

        <div className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Calculator</h1>

          <button
            onClick={() => setDark(!dark)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl hover:bg-indigo-700"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>

        <div className={`${dark ? "bg-gray-800" : "bg-gray-100"} rounded-2xl p-5 mb-5 text-right`}>
          <p className="text-sm opacity-50 mb-2">Result</p>
          <h2 className="text-4xl font-semibold break-all">
            {value}
          </h2>
        </div>

        <div className="grid grid-cols-4 gap-3">
          {buttons.map((btn) => (
            <button
              key={btn}
              onClick={() => handleClick(btn)}
              className={`h-16 rounded-2xl text-xl font-semibold transition
                ${btn === "="
                  ? "bg-indigo-600 text-white hover:bg-indigo-700"
                  : ["÷", "×", "-", "+"].includes(btn)
                  ? "bg-orange-500 text-white hover:bg-orange-600"
                  : ["AC", "+/-", "%", "DEL"].includes(btn)
                  ? dark
                    ? "bg-gray-700 text-white"
                    : "bg-gray-200 text-gray-900"
                  : dark
                    ? "bg-gray-800 text-white hover:bg-gray-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
            >
              {btn}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}
