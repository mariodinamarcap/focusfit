export default function Testimonios() {

    const testimonios = [
        {
            id: 1,
            nombre: "Agustin Lagos",
            cargo: "Alumno FocusFit",
            comentario: "Me ha ayudado mucho en mi rendimiento futbolistico, soy mas rapido y fuerte."
        },
        {
            id: 2,
            nombre: "Pamela Pino",
            cargo: "Plan Rehabilitación",
            comentario: "Comence tras una operacion a mi columna y he mejorado muchisimo, el dolor ha desaparecido por completo."
        },
        {
            id: 3,
            nombre: "Cristobal Valdes",
            cargo: "Plan Continuo",
            comentario: "super personlizado! y los chiquillos te motivan a mejorar siempre.",
        },
        {
            id: 4,
            nombre: "Luis Quintanilla",
            cargo: "Plan Continuo",
            comentario: "Acá me he vuelto a enamorar del deporte!!.",
        }
    ]

    return (
        <section id="testimonios" className="py-24 bg-black/80 backdrop-blur-sm border-t border-gray-900 mt-20">
            <div className="max-w-7xl mx-auto px-6">
                <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
                    Lo que dicen nuestros <span className="text-[#d437b5]">Alumnos</span>
                </h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {testimonios.map((testimonio) => (
                        <div key={testimonio.id} className="bg-[#111] p-8 rounded-2xl border border-gray-800 hover:border-[#d437b5] transition-all hover:-translate-y-2 shadow-lg flex flex-col items-center text-center">
                            <p className="text-gray-300 italic mb-8 flex-grow">"{testimonio.comentario}"</p>

                            <div className="flex flex-col items-center mt-auto">
                                <div className="w-14 h-14 bg-gradient-to-br from-[#d437b5] to-purple-800 rounded-full mb-4 flex items-center justify-center text-white font-bold text-xl shadow-[0_0_10px_rgba(212,55,181,0.5)]">
                                    {testimonio.nombre.charAt(0)}
                                </div>
                                <h4 className="text-white font-bold text-lg">{testimonio.nombre}</h4>
                                <span className="text-gray-500 text-sm mt-1">{testimonio.cargo}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}