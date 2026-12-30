import { useEffect } from 'react';
import { Mail } from 'lucide-react';
import { contactContent } from './Contact.data.js';
import { footerContent } from '@/components/layout/Layout.data.js';
import InstagramIcon from '@/components/ui/instagram-icon';

// Below this width the columns are stacked (Tailwind's lg)
const STACKED_BREAKPOINT = 1024

const Contact = () => {
  useEffect(() => {
    const handleHashScroll = () => {
      if (window.location.hash === '#contacte' && window.innerWidth < STACKED_BREAKPOINT) {
        const contactCol = document.querySelector('.right-column');
        contactCol?.scrollIntoView({ behavior: 'smooth' });
      }
    };

    handleHashScroll();
    window.addEventListener('hashchange', handleHashScroll);

    return () => window.removeEventListener('hashchange', handleHashScroll);

  }, []);


  return (
    <section id="contacte" className="page-section py-24 bg-gray-50">
      <div className="container">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 animate-on-scroll">
          <div className="text-center max-w-3xl mx-auto mb-8 animate-on-scroll">
            <h2 className="heading-lg text-gray-900 mb-4">
              {contactContent.header.title}
            </h2>
            <p className="body-base text-gray-600 max-w-2xl mx-auto text-balance">
              {contactContent.header.subtitle}
            </p>
          </div>
        </div>

        {/* Columns */}
        <div className="bg-white rounded-2xl p-10 shadow-xs border border-gray-100 animate-on-scroll">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">

            {/* LEFT */}
            <div className="flex flex-col h-full text-center lg:text-left justify-between">
              <div>
                <h3 className="text-center heading-md text-gray-900 mb-4">
                  {contactContent.leftColumn.title}
                </h3>
                <p className="text-gray-600 whitespace-pre-line">
                  {contactContent.leftColumn.description1}
                </p>
                <p className="text-gray-600 mb-4 whitespace-pre-line">
                  {contactContent.leftColumn.description2}
                </p>
              </div>

              {/* Store badges, with the QR beside them except on phones */}
              <div className="flex items-center justify-center gap-10 lg:gap-8 xl:gap-12">
                <div className="flex flex-col items-center md:items-start gap-4">
                  <a
                    href={contactContent.leftColumn.appStore.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-opacity hover:opacity-80"
                  >
                    <img
                      src={contactContent.leftColumn.appStore.src}
                      alt={contactContent.leftColumn.appStore.alt}
                      width={144}
                      height={48}
                      loading="lazy"
                      className="h-12"
                    />
                  </a>
                  <a
                    href={contactContent.leftColumn.googlePlay.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block transition-opacity hover:opacity-80"
                  >
                    <img
                      src={contactContent.leftColumn.googlePlay.src}
                      alt={contactContent.leftColumn.googlePlay.alt}
                      width={162}
                      height={48}
                      loading="lazy"
                      className="h-12"
                    />
                  </a>
                </div>
                <figure className="hidden md:block shrink-0 text-center">
                  <img
                    src={contactContent.leftColumn.qr.src}
                    alt={contactContent.leftColumn.qr.alt}
                    // 4 px per QR module plus the border: whole pixels keep it sharp
                    width={150}
                    height={150}
                    loading="lazy"
                    className="mx-auto rounded-lg border border-gray-200"
                  />
                  <figcaption className="mt-2 text-sm text-gray-600">
                    {contactContent.leftColumn.qr.caption}
                  </figcaption>
                </figure>
              </div>
            </div>

            {/* RIGHT */}
            <div className="right-column flex flex-col h-full text-center lg:text-left scroll-mt-32 justify-between">
              <div>
                <h3 className="text-center heading-md text-gray-900 mb-4">
                  {contactContent.rightColumn.title}
                </h3>
                <p className="text-gray-600 mb-6 whitespace-pre-line">
                  {contactContent.rightColumn.description}
                </p>
              </div>

              {/* Email and Instagram, at the bottom */}
              <div className="flex flex-col gap-4">
                <a
                  href={`mailto:${contactContent.rightColumn.email}`}
                  className="inline-flex items-center justify-center gap-2 bg-soomi-500 hover:bg-soomi-600 text-white px-4 py-2 rounded-full transition-colors max-w-full"
                >
                  <Mail className="h-5 w-5 shrink-0" />
                  <b className="text-xs sm:text-sm md:text-lg lg:text-2xl truncate">
                    {contactContent.rightColumn.email}
                  </b>
                </a>

                <a
                  href={footerContent.instagram.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-soomi-500 text-gray-700 hover:bg-soomi-50 px-4 py-2 rounded-full transition-colors max-w-full"
                >
                  <InstagramIcon className="h-5 w-5 shrink-0 text-soomi-600" />
                  <span className="text-sm md:text-base">
                    {footerContent.instagram.label} <b>{footerContent.instagram.handle}</b>
                  </span>
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
