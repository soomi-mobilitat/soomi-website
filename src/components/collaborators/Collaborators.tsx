import type { CSSProperties } from 'react';
import { collaboratorsContent } from './Collaborators.data.js';

const { header, partners, funders, imageHeight } = collaboratorsContent;

// One copy of the partner logos; the marquee shows two in a row and slides by one copy's width
const PartnerLogos = ({ hidden = false }: { hidden?: boolean }) => (
  <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
    {partners.map((partner) => (
      <li key={partner.name} className="mx-5 sm:mx-10">
        <img
          src={partner.src}
          alt={hidden ? '' : partner.name}
          width={partner.width}
          height={imageHeight}
          loading="lazy"
          style={{ '--logo-height': `${partner.height}px` } as CSSProperties}
          // Smaller on phones so more than one logo fits at a time
          className="h-[calc(var(--logo-height)*0.7)] sm:h-(--logo-height) w-auto max-w-none"
        />
      </li>
    ))}
  </ul>
);

const Collaborators = () => {
  return (
    <section id="collaboradors" className="page-section py-24 bg-secondary-50">
      <div className="container">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 animate-on-scroll">
          <h2 className="heading-lg text-gray-900 mb-4">
            {header.title.normal}
            <span className="text-gradient">{header.title.highlight}</span>
          </h2>
          <p className="body-base text-gray-600">{header.description}</p>
        </div>

        <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-xs border border-secondary-100 py-10 animate-on-scroll">
          {/* Partners */}
          <h3 className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
            {collaboratorsContent.partnersLabel}
          </h3>
          <div className="marquee">
            <div className="marquee-track">
              <PartnerLogos />
              <PartnerLogos hidden />
            </div>
          </div>

          <hr className="mx-6 sm:mx-10 my-10 border-gray-100" />

          {/* Funders: always visible, in this order and at the same height */}
          <h3 className="text-center text-xs font-semibold uppercase tracking-wider text-gray-500 mb-6">
            {collaboratorsContent.fundersLabel}
          </h3>
          <ul className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 px-6">
            {funders.map((funder) => (
              <li key={funder.name}>
                <img
                  src={funder.src}
                  alt={funder.name}
                  width={funder.width}
                  height={imageHeight}
                  loading="lazy"
                  className="h-9 sm:h-11 w-auto"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Collaborators;
