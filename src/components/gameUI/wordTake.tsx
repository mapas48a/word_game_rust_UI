
import { invoke } from "@tauri-apps/api/core"
import { Ref, useEffect, useRef, useState } from "react"
import GuessedWord from "./GuessedWord"
import { emojibydff } from "@/lib/utils";

export default function WordTake() {
  const [word,setWord] = useState({word:'',first_char:'',last_char:''});

  const [input_player,setInput_player] = useState([])
  const [isGuessed, setIsGuessed] = useState(false)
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

  useEffect(() => {
    obtainValue();
  }, []);

  useEffect(() => {
    const middle = word_to_find.slice(1, -1).split('').map(() => '_').join(' ');
    setCorrectChar(middle);
    setIsGuessed(false);
  }, [word_to_find]);

  let missedWords = word_to_find.slice(1, -1).split('').map(() => '_').join(' ');

  const [saveCorrectChar, setCorrectChar] = useState(missedWords);

  //Create dff Emojis
  const dff_emojis = emojibydff(word_to_find)

  const findName = () => {
    //TODO: Destructura las palabras del jugador para comparar a nivel de caracter
    //TODO:Comparar arrays

    let word_into_Array = word_to_find.split('')
    let userinput_into_Array = refInput.current?.value.split('')

    validationsWords(word_into_Array,userinput_into_Array)
  }

  useEffect(() => {
    if (!input_player.length) return;
    const currentDisplay = saveCorrectChar.split(' ');
    input_player.forEach((correctLetter: string) => {
      for (let i = 1; i < word_to_find.length - 1; i++) {
        if ((word_to_find[i] as string).toLowerCase() === correctLetter.toLowerCase() && currentDisplay[i - 1] === '_') {
          currentDisplay[i - 1] = correctLetter;
        }
      }
    });
    const updated = currentDisplay.join(' ');

    setCorrectChar(updated);
    if (currentDisplay.every(c => c !== '_')) {
      console.log("Has adivinado la palabra!");
      setIsGuessed(true);
    }
  }, [input_player, word_to_find]);

  if (isGuessed) {
    return <GuessedWord word={word_to_find} dff={dff_emojis} />;
  }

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