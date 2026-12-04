export const collaboratorsContent = {
    header: {
        title: {
            normal: 'Fem camí ',
            highlight: 'plegats',
        },
        description:
            "La prova pilot de Soomi a Mediona, de gener a juny de 2027, vol comprovar com una app de mobilitat compartida pot facilitar els desplaçaments del dia a dia als municipis rurals i valorar-ne l'extensió a altres territoris. Forma part d'ENFOCC2030, un projecte de cooperació LEADER cofinançat per la Unió Europea, i és possible gràcies al suport d'aquestes institucions i entitats. Moltes gràcies!",
    },
    partnersLabel: 'Entitats col·laboradores',
    // Heights in px, balanced by eye: square-ish logos need more height than wide ones
    partners: [
        { name: 'Ajuntament de Mediona', src: '/assets/images/collaborators/ajuntament_mediona.webp', width: 486, height: 52 },
        { name: 'Consorci Leader de la Catalunya Central', src: '/assets/images/collaborators/gal_catalunya_central.webp', width: 230, height: 72 },
        {
            name: "ARCA - Associació d'Iniciatives Rurals i Marítimes de Catalunya, Estratègia marítima de Catalunya 2030, Agenda Rural de Catalunya",
            src: '/assets/images/collaborators/arca.webp',
            width: 791,
            height: 52,
        },
        { name: 'ENFOCC 2030', src: '/assets/images/collaborators/enfocc_2030.webp', width: 181, height: 76 },
    ],
    fundersLabel: 'Amb el finançament de',
    // Order and equal height required by the funders: Generalitat, State and EU first, LEADER last
    funders: [
        { name: 'Generalitat de Catalunya', src: '/assets/images/collaborators/generalitat.webp', width: 477 },
        {
            name: 'Gobierno de España - Ministerio de Agricultura, Pesca y Alimentación',
            src: '/assets/images/collaborators/mapa.webp',
            width: 420,
        },
        { name: 'Cofinançat per la Unió Europea', src: '/assets/images/collaborators/eu_cofunded.webp', width: 516 },
        { name: 'LEADER', src: '/assets/images/collaborators/leader.webp', width: 803 },
    ],
    // Intrinsic height of every logo file
    imageHeight: 120,
};
