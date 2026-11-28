import bgCard from '@/assets/avatar/bg-card.jpg';
import img1 from '@/assets/avatar/img-1.jpg';
import img2 from '@/assets/avatar/img-2.jpg';
import img3 from '@/assets/avatar/img-3.jpg';
import img4 from '@/assets/avatar/img-4.jpg';
import img5 from '@/assets/avatar/img-5.jpg';
import img6 from '@/assets/avatar/img-6.jpg';
import img7 from '@/assets/avatar/img-7.jpg';
import img8 from '@/assets/avatar/img-8.jpg';
import img9 from '@/assets/avatar/img-9.jpg';
import img10 from '@/assets/avatar/img-11.jpg';

export type EmotionIconType =
    | 'fang'
    | 'droplet'
    | 'hood'
    | 'eye'
    | 'patch'
    | 'wing'
    | 'stripes'
    | 'hug'
    | 'ears'
    | 'bell';

export interface EmotionZoneItem {
    id: number;
    title: string;
    code: string;
    archiveLabel: string;
    statusText: string;
    emotionPhrase: string;
    hintText: string;
    matchedImage: string;
    isMatched?: boolean;
    iconType: EmotionIconType;
    cardClass: string;
}

interface EmotionDropZonesProps {
    zones?: EmotionZoneItem[];
    onDropImage?: (zoneId: number) => void;
}

const EmotionIcon = ({ type }: { type: EmotionIconType }) => {
    switch (type) {
        case 'fang':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M14 22 L24 44 L32 28 L40 44 L50 22" strokeLinecap="round" strokeLinejoin="round" />
                    <circle cx="22" cy="18" r="2" className="fill-black" />
                    <circle cx="42" cy="18" r="2" className="fill-black" />
                </svg>
            );
        case 'droplet':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path
                        d="M32 10 C32 10 14 32 14 43 C14 53 22 56 32 56 C42 56 50 53 50 43 C50 32 32 10 32 10 Z"
                        strokeLinejoin="round"
                    />
                    <path d="M24 43 C24 47 27 49 31 49" strokeLinecap="round" />
                </svg>
            );
        case 'hood':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <rect x="16" y="14" width="32" height="36" rx="6" />
                    <path d="M22 24 H42 M20 34 H44 M24 42 H40" strokeLinecap="round" />
                </svg>
            );
        case 'eye':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M8 32 C18 18 46 18 56 32 C46 46 18 46 8 32 Z" strokeLinejoin="round" />
                    <circle cx="32" cy="32" r="7" />
                    <circle cx="34" cy="30" r="2" className="fill-black" />
                </svg>
            );
        case 'patch':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M18 16 H46 L42 50 H22 Z" strokeLinejoin="round" />
                    <path d="M25 26 H39 M26 35 H38" strokeLinecap="round" strokeDasharray="3 3" />
                </svg>
            );
        case 'wing':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M32 36 C24 22 10 20 6 30 C14 32 16 38 12 44 C20 42 26 42 32 36 Z" strokeLinejoin="round" />
                    <path
                        d="M32 36 C40 22 54 20 58 30 C50 32 48 38 52 44 C44 42 38 42 32 36 Z"
                        strokeLinejoin="round"
                    />
                </svg>
            );
        case 'stripes':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <circle cx="32" cy="32" r="18" />
                    <path d="M16 24 H48 M14 32 H50 M16 40 H48" strokeLinecap="round" />
                </svg>
            );
        case 'hug':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M18 28 C12 22 8 16 12 12 C16 8 22 14 24 20" strokeLinecap="round" strokeLinejoin="round" />
                    <path
                        d="M46 28 C52 22 56 16 52 12 C48 8 42 14 40 20"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <circle cx="32" cy="36" r="14" />
                </svg>
            );
        case 'ears':
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M22 26 L18 8 C18 6 24 6 26 12 L28 24" strokeLinejoin="round" />
                    <path d="M42 26 L46 8 C46 6 40 6 38 12 L36 24" strokeLinejoin="round" />
                    <circle cx="32" cy="38" r="14" />
                </svg>
            );
        case 'bell':
        default:
            return (
                <svg viewBox="0 0 64 64" className="w-11 h-11 stroke-black fill-none" strokeWidth="2.5">
                    <path d="M22 20 C16 14 12 10 16 8 M42 20 C48 14 52 10 48 8" strokeLinecap="round" />
                    <path d="M20 44 C20 30 24 24 32 24 C40 24 44 30 44 44 L48 48 H16 Z" strokeLinejoin="round" />
                    <circle cx="32" cy="52" r="3" className="fill-black" />
                </svg>
            );
    }
};

const defaultZones: EmotionZoneItem[] = [
    {
        id: 1,
        title: 'RABIA',
        code: '#01',
        archiveLabel: 'ARCHIVO',
        statusText: 'CHISPA LATENTE',
        emotionPhrase: 'LA FURIA QUE ARDE BAJO UN DISFRAZ',
        hintText: 'Fíjate en la figura con traje peludo morado, mirada cruzada y un pequeño colmillo asomando.',
        matchedImage: img1,
        iconType: 'fang',
        cardClass: '-rotate-2 lg:-rotate-2 lg:translate-y-2 z-10 hover:z-40 hover:rotate-0 hover:-translate-y-2',
    },
    {
        id: 2,
        title: 'DESÁNIMO',
        code: '#02',
        archiveLabel: 'ARCHIVO',
        statusText: 'PASO LENTO',
        emotionPhrase: 'CUANDO EL PESO TE DEJA SENTADO',
        hintText: 'Busca al personaje sentado con orejas largas caídas, expresión apagada y bufanda roja.',
        matchedImage: img2,
        iconType: 'droplet',
        cardClass:
            'rotate-1 lg:rotate-0 lg:-ml-10 lg:-translate-y-3 z-20 hover:z-40 hover:rotate-0 hover:-translate-y-5',
    },
    {
        id: 3,
        title: 'ESCONDERSE',
        code: '#03',
        archiveLabel: 'ARCHIVO',
        statusText: 'FUERA DE VISTA',
        emotionPhrase: 'NO QUIERO QUE ME VEAN HOY',
        hintText: 'Identifica la figura que se cubre la cabeza con una bolsa de papel cosida a mano.',
        matchedImage: img3,
        iconType: 'hood',
        cardClass:
            '-rotate-1 lg:rotate-2 lg:-ml-10 lg:translate-y-2 z-30 hover:z-40 hover:rotate-0 hover:-translate-y-1',
    },
    {
        id: 4,
        title: 'RECELO',
        code: '#04',
        archiveLabel: 'ARCHIVO',
        statusText: 'A LA ESCUCHA',
        emotionPhrase: 'OBSERVAR DESDE LAS SOMBRAS CON CAUTELA',
        hintText: 'Es quien lleva una cabeza de calabaza y una capa con retazos observando en silencio.',
        matchedImage: img4,
        iconType: 'eye',
        cardClass: 'rotate-1 lg:-rotate-2 lg:translate-y-2 z-10 hover:z-40 hover:rotate-0 hover:-translate-y-2',
    },
    {
        id: 5,
        title: 'FRAGILIDAD',
        code: '#05',
        archiveLabel: 'ARCHIVO',
        statusText: 'HILO FINO',
        emotionPhrase: 'UN ABRIGO GASTADO PARA LO QUE DUELE',
        hintText: 'Observa la capucha clara llena de parches y la postura recogida de quien siente frío.',
        matchedImage: img5,
        iconType: 'patch',
        cardClass:
            '-rotate-1 lg:rotate-0 lg:-ml-10 lg:-translate-y-3 z-20 hover:z-40 hover:rotate-0 hover:-translate-y-5',
    },
    {
        id: 6,
        title: 'RETRAIMIENTO',
        code: '#06',
        archiveLabel: 'ARCHIVO',
        statusText: 'ALAS PLISADAS',
        emotionPhrase: 'DOBLAR LAS ALAS Y HACERSE PEQUEÑO',
        hintText: 'Corresponde a la figura con orejas de murciélago y alas oscuras que prefiere apartarse.',
        matchedImage: img6,
        iconType: 'wing',
        cardClass:
            'rotate-2 lg:rotate-2 lg:-ml-10 lg:translate-y-2 z-30 hover:z-40 hover:rotate-0 hover:-translate-y-1',
    },
    {
        id: 7,
        title: 'TENSIÓN',
        code: '#07',
        archiveLabel: 'ARCHIVO',
        statusText: 'FRANJAS FIRMES',
        emotionPhrase: 'MANTENER LA POSTURA EN MEDIO DEL RUIDO',
        hintText: 'Busca el disfraz de oso a rayas oscuras y claras con cabello rosado y mirada firme.',
        matchedImage: img7,
        iconType: 'stripes',
        cardClass: '-rotate-1 lg:-rotate-2 lg:translate-y-2 z-10 hover:z-40 hover:rotate-0 hover:-translate-y-2',
    },
    {
        id: 8,
        title: 'ANHELO',
        code: '#08',
        archiveLabel: 'ARCHIVO',
        statusText: 'BRAZOS ABIERTOS',
        emotionPhrase: 'ESTIRAR LOS BRAZOS BUSCANDO UN ABRAZO',
        hintText: 'Es la figura de osito marrón con parches y brazos alzados hacia lo alto con cabello blanco.',
        matchedImage: img8,
        iconType: 'hug',
        cardClass:
            'rotate-1 lg:rotate-0 lg:-ml-10 lg:-translate-y-3 z-20 hover:z-40 hover:rotate-0 hover:-translate-y-5',
    },
    {
        id: 9,
        title: 'INQUIETUD',
        code: '#09',
        archiveLabel: 'ARCHIVO',
        statusText: 'OREJAS EN ALERTA',
        emotionPhrase: 'SENTIR QUE ALGO ESTÁ A PUNTO DE PASAR',
        hintText: 'Fíjate en el disfraz rosado de conejo con orejas largas erguidas y pañuelo oscuro al cuello.',
        matchedImage: img9,
        iconType: 'ears',
        cardClass:
            'rotate-2 lg:rotate-2 lg:-ml-10 lg:translate-y-2 z-30 hover:z-40 hover:rotate-0 hover:-translate-y-1',
    },
    {
        id: 10,
        title: 'SERENIDAD',
        code: '#10',
        archiveLabel: 'ARCHIVO',
        statusText: 'ECO SUAVE',
        emotionPhrase: 'UN SUSURRO TRANQUILO ENTRE RAMAS Y PLUMAS',
        hintText: 'Corresponde a la figura clara con textura de plumas, pequeñas astas y una campana colgando.',
        matchedImage: img10,
        iconType: 'bell',
        cardClass: '-rotate-2 lg:-rotate-1 lg:translate-y-1 z-20 hover:z-40 hover:rotate-0 hover:-translate-y-3',
    },
];

const EmotionDropZones = ({ zones = defaultZones, onDropImage }: EmotionDropZonesProps) => {
    const rows: EmotionZoneItem[][] = [];
    for (let i = 0; i < zones.length; i += 3) {
        rows.push(zones.slice(i, i + 3));
    }

    return (
        <div className="w-full max-w-6xl mx-auto flex flex-col gap-8 lg:gap-5 px-4 py-8">
            {rows.map((row, rowIndex) => (
                <div
                    key={rowIndex}
                    className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-center justify-center gap-6 sm:gap-5 lg:gap-0"
                >
                    {row.map((zone) => (
                        <article
                            key={zone.id}
                            style={{ backgroundImage: `url(${bgCard})` }}
                            onDragOver={(e) => e.preventDefault()}
                            onDrop={() => onDropImage?.(zone.id)}
                            className={`w-full max-w-[275px] lg:w-[275px] shrink-0 bg-cover bg-center border-2 border-black rounded-xl shadow-[5px_5px_0px_#000000] p-3.5 flex flex-col gap-3 transition-all duration-150 ${zone.cardClass}`}
                        >
                            {/* Header de la card */}
                            <div className="flex items-center justify-between gap-2 bg-white/90 border-2 border-black rounded-lg px-2.5 py-1.5 shadow-[2px_2px_0px_#000000]">
                                <h3 className="text-xs font-black uppercase tracking-[0.08em] text-black">
                                    {zone.title}
                                </h3>
                                <span className="text-[11px] font-mono font-bold text-neutral-700">{zone.code}</span>
                            </div>

                            {/* Zona de drop rectangular (aspect-[3/4]) con borde punteado */}
                            <div className="aspect-[3/4] w-full border-2 border-dashed border-black/55 rounded-lg bg-white/45 p-3 flex flex-col items-center justify-between text-center gap-2 overflow-hidden">
                                {zone.isMatched ? (
                                    <img
                                        src={zone.matchedImage}
                                        alt={zone.title}
                                        className="w-full h-full object-contain rounded-md"
                                    />
                                ) : (
                                    <>
                                        {/* 1. Texto descriptivo de la emoción */}
                                        <p className="text-[11px] font-black uppercase tracking-wide text-black leading-snug">
                                            {zone.emotionPhrase}
                                        </p>

                                        {/* 2. Ícono descriptivo al centro */}
                                        <div className="my-auto py-0.5">
                                            <EmotionIcon type={zone.iconType} />
                                        </div>

                                        {/* 3. Texto pista */}
                                        <p className="text-[11px] font-semibold text-neutral-800 leading-snug bg-white/85 border border-black/25 rounded-md px-2.5 py-2 w-full">
                                            {zone.hintText}
                                        </p>
                                    </>
                                )}
                            </div>

                            {/* Footer estilo ficha de archivo + estado único por tarjeta */}
                            <div className="w-full py-1.5 px-2.5 bg-neutral-950 text-white border-2 border-black rounded-lg flex items-center justify-between text-[10px] font-mono font-bold uppercase tracking-[0.08em]">
                                <span>
                                    {zone.archiveLabel} · {zone.code}
                                </span>
                                <span className="text-amber-200">{zone.isMatched ? '✓ LISTO' : zone.statusText}</span>
                            </div>
                        </article>
                    ))}
                </div>
            ))}
        </div>
    );
};

export default EmotionDropZones;
