import { useState } from "react";

export function useCards() {
  const [cards, setCards] = useState(/** @type {Flashcard[]} */ ([]));

  /**
   * @param {object} newCard
   * @param {string} newCard.frontText
   * @param {string} newCard.backText
   */
  function addCard(newCard) {
    setCards((current) => [
      ...current,
      {
        id: crypto.randomUUID(),
        frontText: newCard.frontText,
        backText: newCard.backText,
      },
    ]);
  }

  /**
   * @param {string} id
   */
  function removeCard(id) {
    setCards((current) => current.filter((card) => card.id !== id));
  }

  /**
   * @param {Partial<Flashcard>&{ id: string }} updatedCard
   */
  function updateCard(updatedCard) {
    setCards((current) =>
      current.map((card) => {
        if (card.id === updatedCard.id) {
          return {
            ...card,
            ...updatedCard,
          };
        }
        return card;
      })
    );
  }

  return {
    addCard,
    removeCard,
    updateCard,
    cards,
  };
}
