export default function GlobalTransferSection() {
  return (
    <section className="global-transfer page-container" id="transfers">
      <div className="global-transfer__heading">
        <h2>You can use our services anywhere in the world</h2>
        <p>Withdraw and transfer money online through our application</p>
      </div>
      <img
        className="global-transfer__map" src="icons/world-map.svg" alt="Карта мира с отмеченными точками международных переводов"
      />
    </section>
  );
}