interface WordDisplayProps {
  first_char: string;
  saveCorrectChar: string;
  last_char: string;
  isGuessed: boolean;
}

export default function WordDisplay({ first_char, saveCorrectChar, last_char, isGuessed }: WordDisplayProps) {
  if (isGuessed) {
    return (
      <div className="p-2 bg-green-500 text-4xl font-bold">
        {first_char}{saveCorrectChar}{last_char}
      </div>
    );
  } else {
    return (
      <h2 className="text-4xl font-bold">
        {first_char}{saveCorrectChar}{last_char}
      </h2>
    );
  }
}