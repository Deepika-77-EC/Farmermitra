import { Volume2 } from "lucide-react";

interface VoiceSuggestionProps {
  text: string;
  lang?: string;
}

export const VoiceSuggestion = ({ text, lang = "en-US" }: VoiceSuggestionProps) => {
  const speak = () => {
    if (!("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = 0.95;
    utterance.pitch = 1;

    window.speechSynthesis.speak(utterance);
  };

  return (
    <button
      onClick={speak}
      className="p-2 rounded-full hover:bg-secondary/40 transition"
      title="Speak Weather Update"
    >
      <Volume2 className="w-6 h-6 text-primary" />
    </button>
  );
};
