
import { invoke } from "@tauri-apps/api/core"
import { Ref, useEffect, useRef, useState } from "react"

export default function WordTake() {
  const [word,setWord] = useState({word:'',first_char:'',last_char:''});

  const [saveCorrectChar,setCorrectChar] = useState([]);
  const {word:word_to_find,first_char,last_char} = word;

  const refInput:Ref<HTMLInputElement> = useRef(null)

  async function obtainValue() {
    setWord(await invoke('obtain_string'));
  }
  
  useEffect(()=>{
    obtainValue()
  },[]);

  const missedWords = word_to_find.split('').map((char,index) =>{
    if (char == word_to_find[0]) return
    if (char == word_to_find[word_to_find.length - 1] && index == word_to_find.length - 1) return 
    return "_"
  }).join(' ');

  //Create dff Emojis
  const dff_emojis = word_to_find.length > 5 ? "🫥" : "😊";

  const findName = (e:React.MouseEvent<HTMLButtonElement>) => {
    //TODO: Destructura las palabras del jugador para comparar a nivel de caracter
    //TODO:Comparar arrays

    let word_into_Array = word_to_find.split('')
    let userinput_into_Array = refInput.current?.value.split('')

    
    invoke('confirmationsData',{
      word_to_find:word_into_Array,
      input_of_player:userinput_into_Array
    }).then(res =>{
      
    });
  }


  return (
    <div className="flex justify-center items-center flex-col gap-3">
        <h2 className="text-4xl font-bold">
         {first_char}{missedWords ?? "_"}{last_char}
        </h2>
        <p className="text-3xl font-bold">
          Dificultad: {dff_emojis}
        </p>
        <input type="text" ref={refInput} />
        <button type="button" onClick={findName}>
          PRUEBA!
        </button>
    </div>
  )
}