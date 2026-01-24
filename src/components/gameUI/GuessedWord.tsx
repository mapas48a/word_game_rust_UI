import { ConfettiSideCannons } from "@/lib/utils";

import { useEffect } from "react";


interface GuessedWordProps {
  word: string;
  dff:string;
}


export default function GuessedWord({ word ,dff}: GuessedWordProps) {
  
  const replay = () =>{
    window.location.reload()
  }

 useEffect(()=>{
  ConfettiSideCannons()
 
  return () =>{
    console.log('se hizo la limpieza...')
  }
  },[])

  
  return (
    <div className="flex flex-col items-center justify-evenly w-full h-full">
      <h2 className="text-2xl uppercase font-semibold">Felicidades haz ganado!</h2>

      <div className="text-4xl font-bold">
        La palabra es:<span className="bg-green-400 p-2 rounded text-white">{word}</span>
      </div>

      <p className="text-xl uppercase font-semibold">Dificultad de la palabra:{dff}</p>

      <button onClick={replay}>
        volver a jugar
      </button>
    </div>
  );
}

