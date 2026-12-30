export const heroContent = {
    slogan: {
        main: 'Comparteix cotxe cada dia',
        highlight: 'amb la teva gent.',
    },
    descriptionInBold: 'Soomi',
    description: [
        { emphasis: false, text: ' connecta conductors i passatgers en ' },
        { emphasis: true, text: 'comunitats locals' },
        { emphasis: false, text: ' de confiança, facilitant ' },
        { emphasis: true, text: 'compartir trajectes habituals' },
        { emphasis: false, text: ' de manera ' },
        { emphasis: true, text: 'eficient, segura i sostenible' },
        { emphasis: false, text: '.' },
    ],
    cta: 'Com funciona',
    features: [
        {
            icon: 'Users',
            title: 'Comunitats',
            description: 'Connecta amb la teva comunitat.',
        },
        {
            icon: 'MapPin',
            title: 'Trajectes',
            description: 'Crea o sol·licita trajectes.',
        },
        {
            icon: 'Calendar',
            title: 'Calendari',
            description: 'Planifica els teus desplaçaments.',
        },
    ],
};

// Fixed order: on wide screens they pair up as (communities, week), (month, publishing),
// (trip, agenda) and (notifications, chat)
export const heroScreenshots = [
    { src: '/assets/images/soomi-screenshots/comunitats.webp', alt: 'Comunitats de Mediona: les teves i les públiques' },
    { src: '/assets/images/soomi-screenshots/calendari-setmana.webp', alt: 'Calendari setmanal amb els trajectes i les sol·licituds de la comunitat' },
    { src: '/assets/images/soomi-screenshots/calendari-mes.webp', alt: 'Calendari mensual amb els trajectes i les sol·licituds de cada dia' },
    { src: '/assets/images/soomi-screenshots/publica-trajecte.webp', alt: 'Formulari per publicar un trajecte, també en altres dies' },
    { src: '/assets/images/soomi-screenshots/trajecte.webp', alt: 'Detall d\'un trajecte amb el recorregut, el conductor i els passatgers' },
    { src: '/assets/images/soomi-screenshots/agenda.webp', alt: 'Agenda amb els propers trajectes i l\'estat de cada reserva' },
    { src: '/assets/images/soomi-screenshots/notificacions.webp', alt: 'Notificacions d\'invitacions i sol·licituds per acceptar o rebutjar' },
    { src: '/assets/images/soomi-screenshots/xat-comunitat.webp', alt: 'Xat de la comunitat per coordinar els trajectes' },
];
