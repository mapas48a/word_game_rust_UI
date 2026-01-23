
import { invoke } from "@tauri-apps/api/core"
import { Ref, use, useEffect, useRef, useState } from "react"

export default function WordTake() {
  const [word,setWord] = useState({word:'',first_char:'',last_char:''});

  const [input_player,setInput_player] = useState([])
  const {word:word_to_find,first_char,last_char} = word;

  const refInput:Ref<HTMLInputElement> = useRef(null)

  //Promises
  async function obtainValue() {
    setWord(await invoke('obtain_string'));
  }
  

  async function validationsWords(word_into_Array:string[],userinput_into_Array:string[]|undefined) {
    setInput_player(await invoke('confirmations_data',{
      rightWord:word_into_Array,
      inputWord:userinput_into_Array
    }))
  }

  useEffect(()=>{
    obtainValue()
  },[]);

  let missedWords = word_to_find.split('').map((char,index) =>{
    if (char == word_to_find[0]) return
    if (char == word_to_find[word_to_find.length - 1] && index == word_to_find.length - 1) return 
    return "_"
  }).join(' ');

  const [saveCorrectChar,setCorrectChar] = useState(missedWords);

  //Create dff Emojis
  const dff_emojis = word_to_find.length > 5 ? "🫥" : "😊";

  const findName = (e:React.MouseEvent<HTMLButtonElement>) => {
    //TODO: Destructura las palabras del jugador para comparar a nivel de caracter
    //TODO:Comparar arrays

    let word_into_Array = word_to_find.split('')
    let userinput_into_Array = refInput.current?.value.split('')

    validationsWords(word_into_Array,userinput_into_Array)
  }

  useEffect(()=>{
    
    const arraysWithIndex = input_player.map((chrOfPlayer) =>{
      if (chrOfPlayer) {
        return word_to_find.indexOf(chrOfPlayer) ?? ''
      }
    })
    let newMissedWrods = ''
    //Update results
    arraysWithIndex.forEach((indexChar)=>{
      if (!indexChar) return

      newMissedWrods = missedWords.split('').map((_,index)=>{
        if (index == (indexChar - 1)) return word_to_find[indexChar]
      }).join(' ')
    })

    console.log(newMissedWrods)
  },[input_player])

  return (
    <div className="flex justify-center items-center flex-col gap-3">
        <h2 className="text-4xl font-bold">
         {first_char}{saveCorrectChar ?? "_"}{last_char}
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