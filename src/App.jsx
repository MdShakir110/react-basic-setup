import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="min-h-screen bg-neutral-950 flex flex-col items-center justify-center p-4 text-white font-sans">
      <div className="max-w-2xl w-full bg-neutral-900/50 backdrop-blur-xl border border-neutral-800 rounded-3xl p-12 shadow-2xl space-y-8 text-center">
        <div className="flex justify-center space-x-8">
          <a
            href="https://vite.dev"
            target="_blank"
            className="hover:scale-110 transition-transform duration-300"
          >
            <img
              src={viteLogo}
              className="w-16 h-16 drop-shadow-[0_0_2rem_rgba(100,108,255,0.5)]"
              alt="Vite logo"
            />
          </a>
          <a
            href="https://react.dev"
            target="_blank"
            className="hover:scale-110 transition-transform duration-300"
          >
            <img
              src={reactLogo}
              className="w-16 h-16 animate-[spin_20s_linear_infinite] drop-shadow-[0_0_2rem_rgba(97,218,251,0.5)]"
              alt="React logo"
            />
          </a>
        </div>

        <h1 className="text-5xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
          Vite + React + Tailwind 4
        </h1>

        <div className="space-y-4">
          <button
            onClick={() => setCount((count) => count + 1)}
            className="group relative px-6 py-3 font-semibold text-neutral-950 bg-white rounded-full transition-all duration-300 hover:bg-neutral-200 hover:ring-4 hover:ring-white/20 active:scale-95"
          >
            Count is <span className="font-mono">{count}</span>
          </button>

          <p className="text-neutral-400 text-sm">
            Everything is configured and ready for your next big idea.
          </p>
        </div>

        <p className="text-xs text-neutral-500 font-medium tracking-widest uppercase">
          Premium Setup Completed
        </p>
      </div>
    </div>
  );
}

export default App;
