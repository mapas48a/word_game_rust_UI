
import { invoke } from "@tauri-apps/api/core"
import { useEffect, useState } from "react"

export default function WordTake() {

  const [word,setWord] = useState({word:'',first_char:''})

  async function obtainValue() {
    setWord(await invoke('obtain_string'))
  }

  useEffect(()=>{
    obtainValue()
  },[])

  return (
    <div className="flex justify-center items-center flex-col gap-3">
        <h2 className="text-4xl font-bold">
          P _ _ _ _Q
        </h2>
        <p className="text-3xl font-bold">
          Dificultad: 😀
        </p>
        {word.word}
    </div>
  )
}