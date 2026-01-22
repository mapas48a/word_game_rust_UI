import { useState } from "react";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import StartButton from "./components/startButton";
import MainGame from "./components/gameUI/mainGame";

function App() {
  const [greetMsg, setGreetMsg] = useState("");

  const [gameStart,setGameStart] = useState(false)

  const [name, setName] = useState("");
  const style_word = "p-2 text-white uppercase font-bold text-4xl";
  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    setGreetMsg(await invoke("greet", { name }));
  }

  return (
    <main className="flex flex-col justify-evenly items-center h-screen">
      <header>
        <h1 className="mt-20 flex gap-1 items-center text-3xl">
          <span className={`${style_word} bg-amber-500`}>
            w
          </span>
          <span className={`${style_word} bg-red-500`}>
            o
          </span>
          <span className={`${style_word} bg-green-500`}>
            r
          </span>
          <span className={`${style_word} bg-blue-500`}>
            d
          </span>
          Game
        </h1>
      </header>

      {!gameStart ? <StartButton setButton={setGameStart} /> : <MainGame />}
    </main>
  );
}

export default App;
