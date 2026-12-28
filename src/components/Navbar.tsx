import { abrirWhatsApp } from "./Abrirwsp"
export default function Navbar() {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-black/70 backdrop-blur-md border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                <img
                    src="/focusfit.png"
                    alt="FocusFit Logo"
                    className="h-14 w-auto object-contain"
                />

                <div className="flex items-center gap-4">

                    <a
                        href="#contacto"
                        className="text-white text-sm md:text-base uppercase font-bold tracking-widest hover:text-[#d437b5] transition-colors"
                    >
                        Contacto
                    </a>

                    <a
                        href="#inscribete"
                        className="bg-[#d437b5] text-black px-4 py-2 rounded-full text-sm md:text-base uppercase font-bold tracking-widest hover:bg-white transition-colors"
                        onClick={() => abrirWhatsApp("¡Hola! Quiero comenzar a entrenar hoy mismo en FocusFit.")}
                    >
                        ¡Inscríbete ya!
                    </a>

                </div>
            </div>
        </nav>
    )
}