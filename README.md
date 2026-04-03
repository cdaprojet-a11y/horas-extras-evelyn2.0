# 🕐 Control de Horas Extra

Una aplicación web simple y elegante para registrar y gestionar las horas extra trabajadas diariamente.

## 📋 Características

- ✅ **Registro diario**: Agrega fácilmente horas extra con fecha, horarios y descripción
- 📊 **Resumen mensual**: Visualiza el total de horas, días trabajados y promedio diario
- 💾 **Almacenamiento local**: Los datos se guardan automáticamente en tu navegador
- ✏️ **Edición y eliminación**: Modifica o elimina registros existentes
- 📅 **Filtro por mes**: Consulta fácilmente los registros de cualquier mes
- 📤 **Exportación CSV**: Descarga tus datos para usarlos en Excel u otros programas
- 📱 **Diseño responsive**: Funciona perfectamente en computadoras y móviles
- 🎨 **Interfaz moderna**: Diseño atractivo e intuitivo con animaciones suaves

## 🚀 Cómo Usar

### Paso 1: Abrir la aplicación
1. Descarga todos los archivos del proyecto
2. Abre el archivo `index.html` en tu navegador web preferido (Chrome, Firefox, Edge, etc.)

### Paso 2: Agregar tu primer registro
1. La fecha se establece automáticamente en el día actual
2. Ingresa tu hora de inicio y fin del trabajo extra
3. Si tuviste tiempo de descanso, regístralo en minutos
4. Agrega una descripción opcional del trabajo realizado
5. Haz clic en "Agregar Registro"

### Paso 3: Ver tus estadísticas
- En la sección "Resumen del Mes" verás:
  - Total de horas extra acumuladas
  - Número de días trabajados
  - Promedio de horas por día

### Paso 4: Gestionar tus registros
- **Editar**: Haz clic en el botón "Editar" de cualquier registro
- **Eliminar**: Haz clic en "Eliminar" para borrar un registro
- **Filtrar**: Usa el selector de meses para ver registros específicos
- **Exportar**: Haz clic en "Exportar a CSV" para descargar tus datos

## 📁 Estructura del Proyecto

```
horas-extra-app/
├── index.html      # Página principal de la aplicación
├── styles.css      # Estilos y diseño visual
├── script.js       # Lógica de la aplicación
└── README.md       # Este archivo de instrucciones
```

## 🔧 Requisitos Técnicos

- **Navegador web moderno**: Chrome, Firefox, Safari, Edge
- **JavaScript habilitado**: La aplicación requiere JavaScript para funcionar
- **Almacenamiento local**: El navegador debe permitir localStorage (generalmente habilitado por defecto)

## 💾 Almacenamiento de Datos

- **Local**: Todos los datos se guardan en el navegador usando `localStorage`
- **Seguro**: Los datos no se envían a servidores externos
- **Permanente**: Los datos permanecen incluso si cierras el navegador
- **Exportación**: Puedes exportar tus datos como archivo CSV para respaldarlos

## 📱 Compatibilidad

La aplicación es compatible con:
- ✅ Computadoras de escritorio (Windows, Mac, Linux)
- ✅ Tabletas (iPad, Android tablets)
- ✅ Teléfonos móviles (iPhone, Android)
- ✅ Todos los navegadores modernos

## 🔍 Características Detalladas

### Registro de Horas
- **Cálculo automático**: La aplicación calcula automáticamente las horas trabajadas
- **Manejo de días siguientes**: Si trabajas hasta después de medianoche, el cálculo es correcto
- **Tiempo de descanso**: Resta automáticamente los minutos de descanso
- **Descripciones**: Agrega notas sobre el trabajo realizado

### Resumen Estadístico
- **Mensual**: Muestra estadísticas del mes actual
- **Total acumulado**: Suma de todas las horas extra del mes
- **Promedio diario**: Calcula el promedio de horas por día trabajado
- **Contador de días**: Muestra cuántos días has trabajado horas extra

### Gestión de Datos
- **Edición**: Modifica cualquier registro existente
- **Eliminación**: Borra registros incorrectos o no deseados
- **Filtrado**: Visualiza registros por mes específico
- **Exportación CSV**: Descarga datos compatibles con Excel

## 🎨 Diseño y Experiencia

- **Interfaz limpia**: Diseño minimalista y profesional
- **Colores agradables**: Gradientes morados modernos
- **Animaciones suaves**: Transiciones elegantes al interactuar
- **Notificaciones**: Confirmaciones visuales de cada acción
- **Diseño responsive**: Se adapta a cualquier tamaño de pantalla

## 🚨 Solución de Problemas

### Preguntas Comunes

**¿Por qué no se guardan mis datos?**
- Asegúrate de que JavaScript esté habilitado
- No uses el modo privado/incógnito del navegador
- No borres los datos del navegador

**¿Puedo usar esta aplicación sin conexión a internet?**
- Sí, una vez cargada, funciona completamente offline

**¿Cómo respaldo mis datos?**
- Usa el botón "Exportar a CSV" para descargar todos tus registros
- Guarda el archivo CSV en un lugar seguro

**¿Puedo instalarla como aplicación?**
- Sí, en navegadores compatibles puedes "Instalar página" desde el menú

## 📞 Soporte

Si tienes algún problema o sugerencia:
1. Asegúrate de estar usando un navegador actualizado
2. Verifica que JavaScript esté habilitado
3. Intenta recargar la página (F5)
4. Si el problema persiste, contacta al desarrollador

## 🔄 Actualizaciones Futuras

Características planeadas para futuras versiones:
- 📈 Gráficos visuales de progreso
- 🎯 Metas mensuales personalizadas
- 🌐 Sincronización en la nube (opcional)
- 🏷️ Etiquetas y categorías
- ⏰ Recordatorios de registro

---

**Creado con ❤️ para facilitar el control de horas extra**
