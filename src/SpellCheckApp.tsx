import React, { useState } from "react";

// Custom dictionary with type safety
const customDictionary: Record<string, string> = {
  teh: "the",
  wrok: "work",
  fot: "for",
  exampl: "example",
};

const SpellCheckApp: React.FC = () => {
  const [inputText, setInputText] = useState<string>("");
  const [suggestedText, setSuggestedText] = useState<string>("");

  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const text = e.target.value;
    setInputText(text);

    const words = text.split(" ");

    const correctedWords = words.map((word) => {
      const correctedWord = customDictionary[word.toLowerCase()];
      return correctedWord || word;
    });

    const firstCorrection = correctedWords.find((word, index) => word !== words[index]);

    setSuggestedText(firstCorrection || "");
  };

  return (
    <div>
      <h1>Spell Check and Auto-Correction</h1>

      <textarea value={inputText} onChange={handleInputChange} placeholder="Enter text..." rows={5} cols={40} />

      {suggestedText && (
        <p>
          Did you mean: <strong>{suggestedText}</strong>?
        </p>
      )}
    </div>
  );
};

export default SpellCheckApp;
