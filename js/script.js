// Toggle Sidebar
function toggleSidebar() {
    document.getElementById('sidebar').classList.toggle('show');
}

// Buscar en tabla
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('buscar');
    if (searchInput) {
        searchInput.addEventListener('keyup', function() {
            const searchTerm = this.value.toLowerCase();
            const tables = document.querySelectorAll('table tbody tr');
            
            tables.forEach(row => {
                const text = row.innerText.toLowerCase();
                row.style.display = text.includes(searchTerm) ? '' : 'none';
            });
        });
    }
});

// Validar formularios
document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const requiredFields = this.querySelectorAll('[required]');
        let isValid = true;
        
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                field.classList.add('is-invalid');
                isValid = false;
            } else {
                field.classList.remove('is-invalid');
            }
        });
        
        if (isValid) {
            alert('Formulario enviado correctamente');
            this.reset();
        } else {
            alert('Por favor completa todos los campos requeridos');
        }
    });
});