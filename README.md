# ⚡ Simulador de Ecuaciones de Maxwell

Una aplicación web interactiva para visualizar la propagación de ondas electromagnéticas en tiempo real, basada en las ecuaciones fundamentales de Maxwell.

## 🌟 Características

- **Visualización en tiempo real** de campos eléctricos (E) y magnéticos (B)
- **Tres tipos de ondas electromagnéticas**:
  - 🌊 Onda plana
  - 📍 Fuente puntual
  - 🔄 Dipolo
- **Controles interactivos**:
  - Ajuste de frecuencia (0.1 - 5 Hz)
  - Control de amplitud (0.1 - 2.0)
  - Activación/desactivación independiente de campos E y B
- **Interfaz educativa** con explicación detallada de cómo se relacionan las cuatro ecuaciones de Maxwell
- **Diseño moderno** con tema oscuro y colores neón (cyan para campo eléctrico, magenta para campo magnético)

## 🎓 Contenido Educativo

La aplicación incluye una sección completa que explica:

1. **Ley de Gauss para la electricidad** - Cómo las cargas crean campos eléctricos
2. **Ley de Gauss para el magnetismo** - Por qué no existen monopolos magnéticos
3. **Ley de Faraday** - Cómo un campo magnético cambiante induce un campo eléctrico
4. **Ley de Ampère-Maxwell** - Cómo un campo eléctrico cambiante crea un campo magnético

También explica la relación crucial entre estas ecuaciones y cómo los campos E y B se regeneran mutuamente para crear ondas que viajan a la velocidad de la luz.

## 🚀 Tecnologías

- **React 19** + **TypeScript** - Framework y tipado
- **Vite** - Build tool y dev server
- **Tailwind CSS v4** - Estilos y diseño
- **Radix UI** - Componentes de UI accesibles
- **Canvas API** - Renderizado de simulación física
- **Bun** - Runtime y package manager

## 📦 Instalación

```bash
# Clonar el repositorio
git clone https://github.com/davidldv/maxwell-lab.git
cd maxwell-lab

# Instalar dependencias
bun install

# Iniciar servidor de desarrollo
bun run dev
```

La aplicación estará disponible en `http://localhost:5173`

## 🎮 Cómo usar

1. **Selecciona el tipo de onda** usando las pestañas en la parte superior
2. **Ajusta la frecuencia** para controlar qué tan rápido oscilan los campos
3. **Modifica la amplitud** para cambiar la intensidad de los campos
4. **Activa/desactiva** los campos E y B para observarlos por separado
5. **Lee la sección educativa** debajo del simulador para entender la física detrás de la visualización

## 🔬 Física detrás del simulador

Las ecuaciones de Maxwell demuestran que los campos eléctricos y magnéticos están intrínsecamente conectados. Cuando un campo eléctrico cambia con el tiempo, genera un campo magnético, y viceversa. Este proceso de regeneración mutua crea ondas electromagnéticas que se propagan por el espacio a la velocidad de la luz (c ≈ 300,000 km/s).

## 📄 Licencia

MIT

## 👤 Autor

David - [@davidldv](https://github.com/davidldv)
