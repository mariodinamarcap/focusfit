import { abrirWhatsApp } from "./Abrirwsp"

export default function Hero() {
    return (
        <section id="hero" className="pt-32">
            <div className="max-w-6xl mx-auto px-6">
                <section id="hero" className="pt-32 pb-16">
                    <div className="max-w-7xl mx-auto px-6 flex flex-col-reverse md:flex-row items-center gap-12">
                        <div className="flex-1 flex flex-col items-center md:items-start text-center md:text-left">
                            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                                Transforma tu <span className="text-[#d437b5]">Cuerpo</span> y Mente
                            </h1>
                            <p className="text-gray-300 text-lg md:text-xl mb-8">
                                Tu bienestar es nuestra prioridad. Únete a FocusFit y alcanza tus metas.
                            </p>
                            <a href="#inscribete" className="bg-[#d437b5] text-black px-8 py-4 rounded-full text-lg font-bold uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_15px_rgba(212,55,181,0.5)]"
                                onClick={() => abrirWhatsApp("¡Hola! Quiero comenzar a entrenar hoy mismo en FocusFit.")}>
                                Comienza Hoy
                            </a>
                        </div>
                        <div className="flex-1 w-full">
                            <img
                                src="/hero.png"
                                alt="Entrenamiento FocusFit"
                                className="w-full h-auto max-h-[500px] object-cover rounded-2xl shadow-[0_0_30px_rgba(212,55,181,0.3)] border border-gray-800"
                            />
                        </div>
                    </div>
                </section>
            </div>
        </section>
    )
}