import bgHero from '@/assets/board/bg-banner.jpg';
import bottomHero from '@/assets/board/bottom.png';
import imgHero from '@/assets/board/img-banner.png';

const Hero = () => {
    return (
        <section
            style={{ backgroundImage: `url(${bgHero})` }}
            className="w-full relative bg-cover bg-left bg-no-repeat overflow-hidden"
        >
            <div className="pt-10 text-center flex flex-col items-center gap-2.5 md:pt-24 xl:pt-20">
                <h1 className="text-5xl font-black uppercase tracking-tight text-black pt-8 [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff] md:pt-18 md:text-6xl lg:text-7xl xl:text-9xl">
                    HIRONO FEEL
                </h1>
                <div className="xl:flex xl:w-full xl:justify-between xl:px-28 xl:mt-8 2xl:px-56">
                    <p className="text-2xl font-bold text-[#a3bba1] leading-6  [text-shadow:-2px_-2px_0_#000,2px_-2px_0_#000,-2px_2px_0_#000,2px_2px_0_#000]  ">
                        Mira la figura y <br />
                        encuentra su emoción.
                    </p>
                    <p className="text-[.9rem] text-neutral-900 leading-4 max-w-md  [text-shadow:-4px_-4px_0_#fff,4px_-4px_0_#fff,-4px_4px_0_#fff,4px_4px_0_#fff] md:text-lg md:leading-6">
                        Lleva o suelta cada imagen sobre la card <br />
                        que coincida con el sentimiento correcto.
                    </p>
                </div>

                <div className="relative w-full h-100  md:h-120 lg:h-150 xl:h-130">
                    <img
                        src={imgHero}
                        alt=""
                        className="absolute max-w-none  left-1/2 -translate-x-1/2 w-132 md:w-2xl lg:w-3xl lg:-bottom-75 xl:w-140 xl:bottom-0"
                    />
                </div>
            </div>
            <div style={{ backgroundImage: `url(${bottomHero})` }} className="h-4 bg-contain"></div>
        </section>
    );
};

export default Hero;
