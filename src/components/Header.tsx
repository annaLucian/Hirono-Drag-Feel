import Button from './Button';
import { type HeaderProps } from '@/types/headerProps';
import logo from '@/assets/logo.png';

const Header = ({ variant = 'home', onBack }: HeaderProps) => {
    if (variant === 'board') {
        return (
            <header className="w-[90%] mx-auto pt-4 pb-2 grid grid-cols-3 items-center md:py-4">
                <div className="">
                    <Button
                        onClick={onBack}
                        className="animate-stamp-nudge-back text-5xl tracking-[0.14em]  hover:-translate-x-0.5 hover:-translate-y-0.5 active:translate-x-0.5 active:translate-y-0.5 active:shadow-[1px_1px_0px_#000000] transition-all duration-150 cursor-pointer select-none md:text-6xl lg:4xl"
                    >
                        ←
                    </Button>
                </div>
                <div className="md:flex md:justify-items-start lg:justify-center">
                    <img src={logo} alt="Hirono Drag & Feel" className="h-18 md:h-22 lg:h-20" />
                </div>
                <div className="justify-self-end">
                    <span className="  text-black text-[.6rem] font-bold md:text-lg lg:text-md">
                        ʕ•ᴥ•ʔ Ordena&Hirono.
                    </span>
                </div>
            </header>
        );
    }
    return (
        <header className="flex justify-center pt-10 lg:absolute lg:top-1/16 lg:left-20">
            <img src={logo} alt="Logo hirono drag y feel" className="h-40 lg:h-30 w-auto" />
        </header>
    );
};

export default Header;
