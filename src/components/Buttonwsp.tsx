import { FaWhatsapp } from "react-icons/fa"

export default function Buttonwsp() {
    return (
        <a
            href="https://wa.me/56941531779?text=Hola%20quiero%20información%20sobre%20FocusFit"
            target="_blank"
            rel="noopener noreferrer"
            className="fixed bottom-6 right-6 z-50 bg-green-500 p-4 rounded-full shadow-lg hover:scale-110 transition-transform"
        >
            <FaWhatsapp className="text-white text-4xl" />
        </a>
    )
}