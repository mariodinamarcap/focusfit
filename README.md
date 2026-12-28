# 🏋️ FocusFit

Sitio web del gimnasio **FocusFit**, en Quinta de Tilcoco. Muestra los planes de entrenamiento personalizado, los testimonios de los alumnos y los datos de contacto. Desde cada plan, el visitante puede escribir directo por WhatsApp.

Es mi primer proyecto para un cliente real: lo hice para el gimnasio donde trabajo.

**👉 Visítalo aquí: [focusfit-entrenamiento.netlify.app](https://focusfit-entrenamiento.netlify.app/)**

![Portada del sitio de FocusFit](docs/captura.jpg)

## ✨ Funcionalidades

- 💪 **Portada** con el lema del gimnasio y un botón para inscribirse.
- 📋 **Planes** de 2, 3 y 4 días por semana, con precio y beneficios. El plan recomendado aparece destacado.
- 💬 **WhatsApp:** cada plan tiene su botón, que abre WhatsApp con un mensaje ya escrito con el nombre del plan. También hay un botón flotante para consultas generales.
- ⭐ **Testimonios** de los alumnos.
- 📍 **Contacto:** dirección, horario y redes sociales.
- 📱 Diseño adaptable a **celular y computador**.

## 🛠️ Tecnologías

- **React** con **TypeScript**
- **Vite**
- **Tailwind CSS**
- **React Icons**
- **Netlify** (publicación del sitio)

## ⚙️ Cómo está hecho

El sitio está dividido en componentes, uno por sección:

| Componente | Qué muestra |
|---|---|
| `Navbar` | El logo y los enlaces a Contacto e Inscríbete |
| `Hero` | La portada con el lema y la foto |
| `Planes` | Las tarjetas de los planes y su botón de WhatsApp |
| `Testimonios` | Las opiniones de los alumnos |
| `Footer` | Contacto, horario y redes sociales |
| `Buttonwsp` | El botón flotante de WhatsApp |

Los planes y los testimonios están guardados como **listas de objetos**, y se dibujan con `map`. Para agregar un plan nuevo, basta con sumar un objeto a la lista.

## 🚀 Cómo correrlo en tu computador

```bash
git clone https://github.com/mariodinamarcap/focusfit.git
cd focusfit
npm install
npm run dev
```

Después abre la dirección que muestra la terminal (normalmente `http://localhost:5173`).
