/**
 * ============================================================================
 * VALIDACIÓN DE FORMULARIOS EN CLIENTE - SENDERO NORTE (Tema 4.1)
 * ============================================================================
 */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Selección del formulario activo en la página
  const form = document.querySelector('form');
  if (!form) return;

  const inputs = form.querySelectorAll('input, select, textarea');

  // 2. Traducción de errores de ValidityState a mensajes claros en español
  function obtenerMensajeError(campo) {
    const v = campo.validity;
    if (v.valueMissing) {
      if (campo.id === 'privacidad') {
        return 'Debes aceptar el tratamiento de datos para continuar.';
      }
      return 'Este campo es obligatorio. Por favor, complétalo.';
    }
    if (v.typeMismatch && campo.type === 'email') {
      return 'Introduce un correo electrónico válido (ej. usuario@ejemplo.com).';
    }
    if (v.patternMismatch) {
      if (campo.id === 'item_id' || campo.id === 'cp') {
        return 'Formato inválido. Debe seguir el patrón de 3 letras mayúsculas, guion y 3 números (ej. KNI-001).';
      }
      return 'El formato introducido no coincide con el patrón requerido.';
    }
    if (v.tooShort) {
      return `Debe tener al menos ${campo.minLength} caracteres (has introducido ${campo.value.length}).`;
    }
    if (v.rangeUnderflow) {
      return `El valor mínimo permitido es ${campo.min}.`;
    }
    if (v.rangeOverflow) {
      if (campo.type === 'date') {
        return `La fecha no puede ser posterior a ${campo.max}.`;
      }
      return `El peso no puede superar los ${campo.max} g (25 kg).`;
    }
    if (v.stepMismatch) {
      return 'El valor debe ser un número entero en gramos.';
    }
    return '';
  }

  // 3. Comprobación individual y actualización visual / accesible
  function validarCampo(campo) {
    if (campo.readOnly) return;
    const errorContenedor = document.getElementById(`${campo.id}_error`);
    if (!errorContenedor) return;

    if (!campo.checkValidity()) {
      errorContenedor.textContent = obtenerMensajeError(campo);
      campo.classList.add('invalid');
      campo.classList.remove('valid');
    } else {
      errorContenedor.textContent = '';
      campo.classList.remove('invalid');
      campo.classList.add('valid');
    }
  }

  // 4. Escuchadores de eventos (al salir del campo o corregir)
  inputs.forEach(campo => {
    campo.addEventListener('blur', () => validarCampo(campo));
    campo.addEventListener('input', () => {
      if (campo.classList.contains('invalid')) {
        validarCampo(campo);
      }
    });
    if (campo.type === 'checkbox' || campo.tagName === 'SELECT') {
      campo.addEventListener('change', () => validarCampo(campo));
    }
  });

  // 5. Validación global al pulsar Enviar (submit)
  form.addEventListener('submit', (e) => {
    let formValido = true;
    inputs.forEach(campo => {
      if (!campo.readOnly && !campo.checkValidity()) {
        validarCampo(campo);
        formValido = false;
      }
    });

    if (!formValido) {
      e.preventDefault();
      const primerError = form.querySelector('.invalid');
      if (primerError) primerError.focus();
    }
  });
});