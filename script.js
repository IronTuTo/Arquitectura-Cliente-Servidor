// --- ARCHIVO DE LÓGICA JAVASCRIPT ---

// 1. Función para animar la aparición de las secciones al hacer scroll
const observarSecciones = () => {
    // Seleccionamos todas las etiquetas <section>
    const secciones = document.querySelectorAll('section');
    
    // Configuramos el "Observador" (Intersection Observer)
    const opciones = {
        threshold: 0.2 // Se activa cuando el 20% de la sección es visible
    };

    const aparecedor = new IntersectionObserver((entries, aparecedor) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return; // Si no es visible, no hace nada
            
            // Si es visible, le añade una clase de CSS para que aparezca
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
            aparecedor.unobserve(entry.target); // Deja de observar una vez que ya apareció
        });
    }, opciones);

    // Aplicamos el estado inicial oculto a cada sección
    secciones.forEach(seccion => {
        seccion.style.opacity = "0";
        seccion.style.transform = "translateY(30px)";
        seccion.style.transition = "all 0.6s ease-out";
        aparecedor.observe(seccion);
    });
};

// 2. Ejecutar la función cuando el documento esté listo
document.addEventListener('DOMContentLoaded', observarSecciones);

/* NOTA PEDAGÓGICA: 
   Aquí JavaScript está "escuchando" el evento de scroll del cliente. 
   Es un ejemplo de interactividad pura que no se puede hacer solo con CSS. */