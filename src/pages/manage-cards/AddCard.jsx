import { useRef, useState } from "react";

/**
 *
 * @param {object} props
 * @param {(card: Flashcard) => void} props.handleAddCard
 * @returns
 */
export function AddCard(props) {
  const [frontText, setFrontText] = useState("");
  const [backText, setBackText] = useState("");

  /** @type {React.RefObject<null | HTMLInputElement>} */
  const frontTextInputRef = useRef(null);

  /** @type {React.FormEventHandler<HTMLFormElement> } */
  const handleSubmit = (e) => {
    e.preventDefault();
    props.handleAddCard({
      id: crypto.randomUUID(),
      backText: backText,
      frontText: frontText,
    });

    setBackText("");
    setFrontText("");

    if (!frontTextInputRef.current) {
      return;
    }
    frontTextInputRef.current.focus();
  };

  return (
    <form onSubmit={handleSubmit}>
      <div>Nueva tarjeta</div>

      <div>
        <label htmlFor="frontText">Texto del frente:</label>
        <input
          id="frontText"
          ref={frontTextInputRef}
          value={frontText}
          onChange={(e) => setFrontText(e.target.value)}
          required
          minLength={3}
          type="text"
        />
      </div>
      <div>
        <label htmlFor="backText">Texto de atras:</label>
        <input
          id="backText"
          value={backText}
          onChange={(e) => setBackText(e.target.value)}
          type="text"
          required
          minLength={3}
        />
      </div>
      <button type="submit">Agregar</button>
    </form>
  );
}
