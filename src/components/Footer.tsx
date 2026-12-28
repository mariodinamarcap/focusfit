export default function Footer() {
    return (
        <>
            <section id="contacto">
                <footer className="bg-black text-white py-10 mt-20">

                    <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-3 gap-8">

                        <div className="col-span-1 md:col-span-3 text-center border-b-2 border-[#d437b5] pb-6">
                            <img src="/focusfit.png" alt="FocusFit Logo" className="h-14 w-auto object-contain ml-auto mr-auto" />
                            <p className="text-gray-400 text-sm">Tu bienestar es nuestra prioridad</p>
                        </div>

                        <div className="col-span-1">
                            <h4 className="uppercase font-bold border-b border-gray-600 pb-2 mb-4">Contacto</h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li>📍 Alto del rio, Quinta de tilcoco</li>
                                <li>📱 +56 9 41531779
                                    📱 +56 9 83804116
                                </li>
                                <li>📧 vania.quintanilla.i@gmail.com</li>
                                <li>⏰ Lun - Sáb: 8:00 AM - 21:00 PM</li>
                            </ul>
                        </div>

                        <div className="col-span-1">
                            <h4 className="uppercase font-bold border-b border-gray-600 pb-2 mb-4">Redes sociales</h4>
                            <div className="flex space-x-4">
                                {/* Aquí puedes agregar íconos de redes sociales */}
                                <div className="w-10 h-10 bg-[#d437b5] rounded-full flex items-center justify-center text-black font-bold">F</div>
                                <div className="w-10 h-10 bg-[#d437b5] rounded-full flex items-center justify-center text-black font-bold">I</div>
                            </div>
                        </div>

                    </div>

                    <div className="max-w-6xl mx-auto px-6 mt-8 border-t border-gray-800 pt-6 text-center">
                        <p className="text-gray-500 text-sm">
                            &copy; {new Date().getFullYear()} FocusFit. Todos los derechos reservados.
                        </p>
                    </div>

                </footer>
            </section>
        </>
    )
}