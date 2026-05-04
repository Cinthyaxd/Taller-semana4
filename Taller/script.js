document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('registroForm');
    const btnPromo = document.getElementById('btn-promo');
    const banner = document.getElementById('banner');

    // 1. EVENTO DE CLIC (Manejo del DOM)
    btnPromo.addEventListener('click', () => {
        banner.classList.toggle('hidden'); // Alterna mostrar/ocultar
    });

    // 2. FUNCIÓN DE VALIDACIÓN (Lógica)
    const validar = (id, check, msg) => {
        const input = document.getElementById(id);
        const error = document.getElementById(`error-${id}`);
        
        if (!check(input.value)) {
            input.classList.add('invalido');
            error.innerText = msg;
            return false;
        }
        input.classList.remove('invalido');
        error.innerText = "";
        return true;
    };

    // 3. EVENTO DE ENVÍO (Submit)
    form.addEventListener('submit', (e) => {
        e.preventDefault(); // Detiene la recarga de página

        // Evaluamos cada input
        const vNombre = validar('nombre', v => v.length >= 3, "Nombre muy corto (mín. 3)");
        const vEmail = validar('email', v => v.includes('@'), "Email no válido");
        const vPass = validar('pass', v => v.length >= 6, "Mínimo 6 caracteres");
        const vEdad = validar('edad', v => v >= 18, "Debes ser mayor de 18");

        if (vNombre && vEmail && vPass && vEdad) {
            alert(" ¡Cuenta creada exitosamente!");
            form.reset();
        }
    });
});
