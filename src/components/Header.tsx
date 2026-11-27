import logo from '@/assets/logo.png';
const Header = () => {
    return (
        <header className="flex justify-center pt-10 lg:absolute lg:top-1/16 lg:left-20">
            <img src={logo} alt="Logo hirono drag y feel" className="h-40 lg:h-44 w-auto" />
        </header>
    );
};

export default Header;
