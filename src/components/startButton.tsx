export default function StartButton({setButton}:{setButton:any}) {

  const startGame = () =>{
    setButton(true)
    console.log("me ejecuto?")
  }

  return <button 
  className="p-5 font-bold hover:scale-105 transition border-amber-300 border" onClick={() => startGame()}>
    Jugar!
  </button>
}