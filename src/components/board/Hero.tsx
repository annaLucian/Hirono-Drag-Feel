import bgHero from '@/assets/board/bg-banner.jpg';
import bottomHero from '@/assets/board/bottom.png';
import imgHero from '@/assets/board/img-banner.png';

const Hero = () => {
    return (
        <section
            style={{ backgroundImage: `url(${bgHero})` }}
            className="w-full relative bg-cover bg-left bg-no-repeat"
        >
            <div className="pt-10 text-center flex flex-col items-center gap-2.5">
                <h1 className="text-5xl font-black uppercase tracking-tight text-black pt-8 [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff]">
                    HIRONO FEEL
                </h1>
                <p className="text-2xl font-bold text-[#a3bba1] leading-6  [text-shadow:-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000,2px_2px_0_#000]">
                    Mira la figura y <br />
                    encuentra su emoción.
                </p>
                <p className="text-[.9rem] text-neutral-900 leading-4 max-w-md  [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff]">
                    Lleva o suelta cada imagen sobre la card <br />
                    que coincida con el sentimiento correcto.
                </p>
                <div className="relative w-full h-100 overflow-hidden">
                    <img src={imgHero} alt="" className="absolute max-w-none  left-1/2 -translate-x-1/2 w-132" />
                </div>
            </div>

            <img src={bottomHero} alt="" className="absolute w-full object-contain -bottom-2" />
        </section>
    );
};

export default Hero;
