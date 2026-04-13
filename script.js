// Esperar a que el contenido HTML termine de cargar
document.addEventListener('DOMContentLoaded', function() {
    
    // Obtener el contenedor donde se mostrará la fecha
    const contenedorFecha = document.getElementById('fecha-generacion');
    
    // Generar la fecha actual
    const fechaActual = new Date();
    
    // Configurar el formato en español (Ej: "lunes, 13 de abril de 2026")
    const opcionesDeFormato = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    const fechaFormateada = fechaActual.toLocaleDateString('es-MX', opcionesDeFormato);
    
    // Insertar la fecha en el HTML
    contenedorFecha.textContent = 'Documento generado el: ' + fechaFormateada;
    
});
