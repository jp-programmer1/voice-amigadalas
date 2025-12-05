import { useCallback, useState } from "react";
import "./App.css";
import { PILLS } from "./pills";

function App() {
  const [text, setText] = useState("");
  const [isSpeaking, setIsSpeaking] = useState(false);

  const onPlay = useCallback((_text: string) => {
    if (!_text) return;

    console.log(speechSynthesis.getVoices());

    setIsSpeaking(true);

    const utter = new SpeechSynthesisUtterance(_text);
    utter.pitch = 2.5;
    utter.rate = 0.9;
    // utter.voice = speechSynthesis
    //   .getVoices()
    //   .find((v) => v.name === "Eddy (alemán (Alemania))");

    utter.onend = () => {
      setIsSpeaking(false);
    };

    speechSynthesis.speak(utter);
  }, []);

  const onClickPlay = useCallback(
    () => {
      onPlay(text);
    },
    [text, onPlay]
  );

  const onClear = useCallback(
    () => {
      setText("");
    },
    []
  );

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
        e.preventDefault();
        onClickPlay();
      }
    },
    [onClickPlay]
  );

  return (
    <>
      <div className="character-container">
        <div className={`character ${isSpeaking ? "speaking" : ""}`}>🐸</div>
      </div>

      <div className="pill-constianer">
        {PILLS.map((pill, index) => (
          <button
            key={index}
            className="button-pill"
            onClick={() => {
              onPlay(pill.text);
            }}
          >
            {pill.label}
          </button>
        ))}
      </div>

      <div>
        <textarea
          value={text}
          autoFocus
          cols={100}
          rows={10}
          className="textarea-custom"
          onChange={(e) => {
            setText(e.target.value);
          }}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className="card">
        <button style={{margin: '0 1rem'}} onClick={() => {
          onClear();
        }}>Clear</button>
        <button onClick={() => {
          onClickPlay();
        }}>Play</button>
      </div>
    </>
  );
}

export default App;
