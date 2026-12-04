# Diccionario de Campos - Entrada Principal de Datos (Sendero Norte)

Entidad principal: **Ficha de Equipamiento (`GearItem`)**  
Dominio: Gestión de inventario técnico y cálculo de peso para bushcraft y vivac.

| Campo     | Etiqueta          | Tipo de Input     | Obligatorio       | Restricciones / Reglas                      | Mensaje de ayuda / error |
| :---      | :---              | :---              | :---              | :---                                        | :---                     |
| `item_id` | Código SKU / ID   | `text`            | Sí                | `pattern="^[A-Z]{3}-[0-9]{3}$"` (Ej. `REF-001`, `KNI-042`) | "Formato requerido: 3 letras mayúsculas, guion y 3 números." |
| `name`    | Nombre del equipo | `text`            | Sí                | `minlength="3"`, `maxlength="60"`           | "Debe tener entre 3 y 60 caracteres." |
| `category`| Categoría principal| `select`         | Sí                | Opciones: `corte`, `fuego`, `refugio`, `cocina_agua`, `primeros_auxilios` | "Selecciona una categoría válida del listado." |
| `weight_g`| Peso unitario (gramos) | `number`     | Sí                | `min="1"`, `max="25000"`, `step="1"`        | "Introduce un peso entero en gramos (entre 1 g y 25.000 g)." |
| `priority`| Nivel de prioridad| `radio`           | Sí                | Valores: `esencial`, `recomendado`, `opcional` | "Indica si es un elemento básico u opcional." |
| `packable`| Empacable en mochila | `checkbox`     | No                | Booleano (`true`/`false`)                   | Marcado por defecto si se incluye en la carga base. |
| `acquisition_date` | Fecha de adquisición | `date`| No                | Formato estándar ISO (`YYYY-MM-DD`)         | "Selecciona una fecha válida." |
| `notes`   | Observaciones técnicas | `textarea`   | No                | `maxlength="300"`                           | "Máximo 300 caracteres." |