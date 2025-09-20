import { useCards } from "../../hooks/useCards";
import { AddCard } from "./AddCard";
import { ListCards } from "./ListCards";

export function ManageCardsPage() {
  const { cards, addCard, removeCard } = useCards();
  return (
    <>
      <h1>Administrar tarjetas</h1>

      <ListCards cards={cards} handleRemoveCard={removeCard} />
      <AddCard handleAddCard={addCard} />
    </>
  );
}
