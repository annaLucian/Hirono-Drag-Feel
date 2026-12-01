import { type ButtonProps } from '@/types/buttonProps';

const Button = ({ children = 'Empezar', onClick, className = '', icon }: ButtonProps) => {
    return (
        <button type="button" onClick={onClick} className={className}>
            <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 -translate-x-full bg-linear-to-r from-transparent via-black/10 to-transparent transition-transform duration-500 ease-out group-hover:translate-x-full"
            />
            <span className="relative flex items-center gap-2">
                {children}
                <span className="inline-block transition-transform duration-200 group-hover:translate-x-1">{icon}</span>
            </span>
        </button>
    );
};

export default Button;
