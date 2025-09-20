/**
 * @param {object} props
 * @param {Flashcard[]} props.cards
 * @param {(id: string) => void} props.handleRemoveCard
 */
export function ListCards(props) {
  /**
   * @param {string} id
   */
  function onClickRemoveCard(id) {
    if (confirm("¿Desea eliminar la tarjeta?")) {
      props.handleRemoveCard(id);
    }
  }

  return (
    <>
      <table style={{ tableLayout: "fixed", width: "100%" }}>
        <thead>
          <tr>
            <th>Texto del frente</th>
            <th>Texto de atras</th>
            <th style={{ width: "10%" }}>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {props.cards.map((card) => (
            <tr key={card.id}>
              <td style={{ overflowWrap: "break-word", verticalAlign: "top" }}>
                {card.frontText}
              </td>
              <td style={{ overflowWrap: "break-word", verticalAlign: "top" }}>
                {card.backText}
              </td>
              <td style={{ overflowWrap: "break-word", verticalAlign: "top" }}>
                <button onClick={() => onClickRemoveCard(card.id)}>X</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}
