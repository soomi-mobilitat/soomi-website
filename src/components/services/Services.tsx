import { servicesContent } from './Services.data.js';

const MunicipalServices = () => {
  const { header } = servicesContent;

  return (
    <section id="serveis" className="page-section py-24 bg-white">
      <div className="container">

        {/* HEADER */}
        <div className="text-center max-w-4xl mx-auto mb-20 animate-on-scroll">
          <h2 className="heading-lg text-gray-900 mb-4">
            {header.title.before}
            <span className="text-gradient">{header.title.highlight}</span>
            {header.title.after}
          </h2>

          <p className="body-base text-gray-600 mb-10">
            {header.description}
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href={header.ctaPrimary.href}
              className="flex items-center justify-center px-6 py-3 bg-soomi-500 text-gray-900 font-semibold rounded-full hover:bg-soomi-400 transition-colors"
            >
              {header.ctaPrimary.label}
            </a>

            <a
              href={header.ctaSecondary.href}
              className="flex items-center justify-center px-6 py-3 border border-secondary-500 text-secondary-600 font-medium rounded-full hover:bg-secondary-50 transition-colors"
            >
              {header.ctaSecondary.label}
            </a>
          </div>
        </div>

        {/* SERVICES */}
        <div id="services-details" className="animate-on-scroll scroll-mt-32">
          <h3 className="heading-md text-center text-gray-900 mb-12">
            {servicesContent.servicesHeader}
          </h3>

          {/* One column of side-by-side cards on tablets: three columns are too narrow below lg */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 xl:gap-10">
            {servicesContent.services.map((service) => {
              const Icon = service.icon;
              return (
                <article
                  key={service.title}
                  className="bg-secondary-50 rounded-3xl overflow-hidden border border-secondary-100 shadow-xs flex flex-col md:flex-row lg:flex-col h-full"
                >
                  <picture className="block md:w-2/5 md:shrink-0 lg:w-auto">
                    <source
                      srcSet={service.imageSrcSet ?? service.image.replace(/\.(jpg|jpeg)$/, '.webp')}
                      sizes="(min-width: 1024px) 33vw, (min-width: 768px) 40vw, 100vw"
                      type="image/webp"
                    />
                    <img
                      src={service.image}
                      alt={service.alt}
                      width={1200}
                      height={800}
                      loading="lazy"
                      className="w-full aspect-[3/2] md:aspect-auto md:h-full lg:aspect-[3/2] lg:h-auto object-cover"
                    />
                  </picture>

                  <div className="p-8 lg:p-6 xl:p-8 flex-1">
                    {/* Icon above the title while the three columns are narrow */}
                    <div className="flex items-center gap-4 mb-6 lg:flex-col lg:items-start xl:flex-row xl:items-center">
                      <div className="h-12 w-12 shrink-0 rounded-xl bg-secondary-100 text-secondary-500 flex items-center justify-center">
                        <Icon className="h-6 w-6" />
                      </div>
                      <h4 className="heading-sm text-gray-900">{service.title}</h4>
                    </div>

                    <ul className="space-y-3 text-gray-700 text-sm">
                      {service.items.map((item) => {
                        const ItemIcon = item.icon;
                        return (
                          <li key={item.text} className="flex gap-3">
                            <ItemIcon className="h-5 w-5 shrink-0 text-secondary-500" />
                            <span>{item.text}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default MunicipalServices;
