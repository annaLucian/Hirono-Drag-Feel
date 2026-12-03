interface FooterProps {
    isBoard: boolean;
}

const Footer = ({ isBoard = false }: FooterProps) => {
    const styleBoardFooter = !isBoard ? { borderTop: '2px dashed #878787' } : { borderTop: 'none' };
    return (
        <footer
            style={styleBoardFooter}
            className=" w-full text-center text-md px-6 py-10 lg:text-xl text-gray-600 [text-shadow:-2px_-2px_0_#fff,2px_-2px_0_#fff,-2px_2px_0_#fff,2px_2px_0_#fff] mt-28"
        >
            <small className="text-inherit">&copy; 2026 @Hirono — Espacio interactivo de emociones</small>
            <p className="hidden">Arrastra cada figura según lo que sientas hoy</p>
        </footer>
    );
};

export default Footer;
