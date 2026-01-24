import confetti from "canvas-confetti"
import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
//confettis
export function ConfettiSideCannons() {
    const end = Date.now() + 3 * 1000 // 3 seconds
    const colors = ["#a786ff", "#fd8bbc", "#eca184", "#f8deb1"]
    const frame = () => {
      if (Date.now() > end) return
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        startVelocity: 60,
        origin: { x: 0, y: 0.5 },
        colors: colors,
      })
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        startVelocity: 60,
        origin: { x: 1, y: 0.5 },
        colors: colors,
      })
      requestAnimationFrame(frame)
    }
    frame()
  }

export const emojibydff = (word:string):string =>{
  if (word.length > 15) return "🥵"
  if (word.length > 13) return "🤯"
  if (word.length > 11) return "😰"
  if (word.length > 9) return "😅"
  if (word.length > 7) return "😌"
  if (word.length > 5) return "😊"
  if (word.length > 3) return "🙂"
  return "facil"
}
