export const abrirWhatsApp = (mensaje: string) => {
    const numero = "56941531779"
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`
    window.open(url, "_blank")
}