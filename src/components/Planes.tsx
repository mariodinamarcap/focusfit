export default function Planes() {
    const abrirWhatsApp = (nombrePlan: string) => {
        const numero = "56941531779"
        const mensaje = `Hola! Estoy interesado en el ${nombrePlan}`
        const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
        window.open(url, "_blank")
    }

    const planes = [

        {
            id: 1,
            nombre: "Plan 3 días",
            descripcion: "Entrena con un personal trainer",
            precio: 50000,
            duracion: "Un mes",
            destacado: true,
            beneficios: [
                "tu escoges el horario",
                "3 clases personalizadas por semana",
                "fijamos tus objetivos",
                "seguimiento de tus progresos",
                "asesoramiento ejercicios"

            ]
        },

        {
            id: 2,
            nombre: "Plan 2 días",
            descripcion: "Entrena con un personal trainer",
            precio: 45000,
            duracion: "Un mes",
            destacado: false,
            beneficios: [
                "tu escoges el horario",
                "2 clases personalizadas por semana",
                "fijamos tus objetivos",
                "seguimiento de tus progresos",
                "asesoramiento ejercicios"
            ]
        },

        {
            id: 3,
            nombre: "Plan 4 días",
            descripcion: "Entrena con un personal trainer",
            precio: 58000,
            duracion: "Un mes",
            destacado: false,
            beneficios: [
                "tu escoges el horario",
                "4 clases personalizadas por semana",
                "fijamos tus objetivos",
                "seguimiento de tus progresos",
                "asesoramiento ejercicios"
            ]
        },
        {
            id: 4,
            nombre: "Plan 5 días",
            descripcion: "Entrena con un personal trainer",
            precio: 70000,
            duracion: "Un mes",
            destacado: false,
            beneficios: [
                "tu escoges el horario",
                "5 clases personalizadas por semana",
                "fijamos tus objetivos",
                "seguimiento de tus progresos",
                "asesoramiento ejercicios"
            ]
        }

        ,
        {
            id: 5,
            nombre: "Plan rehabilitador",
            descripcion: "Entrena con un profesional de la Rehabilitación",
            precio: 80000,
            duracion: "Un mes",
            destacado: false,
            beneficios: [
                <span className="text-[#d437b5]"> plan fonasa o isapre 10 sesiones</span>,
                "tu escoges el horario",
                "clases totalmente personalizadas",
                "fijamos los objetivos de tu médico tratante",
                "seguimiento de tus progresos",
                "asesoramiento ejercicios"

            ]
        }

    ]

    return (
        <div className="pt-32 max-w-[1500px] mx-auto px-4 grid gap-6 md:grid-cols-3 lg:grid-cols-5">
            {planes.map((plan) => (
                <div key={plan.id} className={`p-6 rounded-xl border ${plan.destacado ? 'border-[#d437b5] shadow-[0_0_15px_rgba(212,55,181,0.3)]' : 'border-gray-700'} bg-black/60 backdrop-blur-sm flex flex-col`}>
                    {plan.destacado && <span className="bg-[#d437b5] text-black text-xs font-bold uppercase tracking-wider py-1 px-3 rounded-full self-start mb-4">Recomendado</span>}
                    <h3 className="text-xl lg:text-2xl font-bold text-white mb-2">{plan.nombre}</h3>
                    <p className="text-gray-400 text-sm mb-4">{plan.descripcion}</p>
                    <div className="mb-6">
                        <span className="text-3xl lg:text-4xl font-bold text-[#d437b5]">${plan.precio.toLocaleString('es-CL')}</span>
                        <span className="text-gray-500 text-xs lg:text-sm block lg:inline">/{plan.duracion}</span>
                    </div>
                    <ul className="space-y-3 mb-8 flex-grow">
                        {plan.beneficios.map((beneficio, index) => (
                            <li key={index} className="flex items-start text-xs lg:text-sm text-gray-300">
                                <span className="text-[#d437b5] mr-2">✓</span>
                                {beneficio}
                            </li>
                        ))}
                    </ul>
                    <button
                        onClick={() => abrirWhatsApp(plan.nombre)}
                        className="w-full py-3 rounded-lg font-bold uppercase tracking-wider text-xs lg:text-sm transition-colors mt-auto bg-[#d437b5] text-black hover:bg-white hover:text-black">
                        Elegir Plan
                    </button>
                </div>
            ))}
        </div>
    )
}