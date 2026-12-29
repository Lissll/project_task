import { SITE_CONTENT } from '../utils/siteContent';

export default function GlobalTransferSection() {
  return (
    <section className="global-transfer page-container" id="transfers">
      <div className="global-transfer__heading">
        <h2>{SITE_CONTENT.globalTransfer.title}</h2>
        <p>{SITE_CONTENT.globalTransfer.description}</p>
      </div>

      <img
        className="global-transfer__map" src="/icons/world-map.svg" alt={SITE_CONTENT.globalTransfer.mapAlt}/>
    </section>
  );
}