# Amigo Secreto - Juego Web

## Descripción

Este proyecto es una  web interactiva del juego "Amigo Secreto", donde los usuarios pueden agregar los nombres de sus amigos y luego realizar un sorteo para ver qué amigo le toca.

## Tecnologías Utilizadas

- **HTML5**: Para la estructura básica de la página web.
- **CSS**: Para el diseño y la disposición visual de la página. El archivo `style.css` contiene los estilos personalizados.
- **JavaScript**: Para la lógica de interacción con el usuario y el sorteo de los amigos secretos. El archivo `app.js` maneja la funcionalidad del juego.

## Características

- **Agregar amigos**: Los usuarios pueden ingresar los nombres de sus amigos en un campo de texto y añadirlos a la lista.
- **Ver lista de amigos**: Los nombres de los amigos añadidos se muestran dinámicamente en una lista.
- **Sorteo de Amigo Secreto**: Al hacer clic en el botón de "Sortear", el sistema selecciona un amigo al azar o asigna un amigo secreto a todos los participantes de manera aleatoria.

## Instrucciones de Uso
 **Agregar Amigos**: Escribe los nombres de los amigos en el campo de texto y haz clic en "Añadir" para agregarlos a la lista.
 **Sortear Amigo Secreto**: Una vez que hayas agregado todos los amigos, haz clic en el botón "Sortear" para obtener los resultados.
**Ver los Resultados**: Los resultados del sorteo aparecerán en una lista mostrando qué amigo es el "Amigo Secreto" de cada uno.

## Requisitos

- Un navegador web moderno (como Google Chrome, Mozilla Firefox, etc.) para visualizar y usar la aplicación.
- Conexión a Internet para cargar las fuentes de Google Fonts.

## Estructura del Proyecto

- `index.html`: Contiene la estructura HTML de la página, incluyendo el formulario y la lista para mostrar los amigos.
- `style.css`: Contiene los estilos personalizados de la página.
- `app.js`: Contiene la lógica en JavaScript para manejar la adición de amigos y el sorteo del amigo secreto.

## Funcionalidad

### 1. **Agregar Amigos**
- Los usuarios ingresan el nombre de un amigo en el campo de texto y hacen clic en "Añadir".
- Si el nombre ya existe o si el campo está vacío, se muestra una alerta.

### 2. **Sortear Amigo Secreto**
- Los usuarios hacen clic en el botón "Sortear" para que el sistema seleccione un amigo aleatorio.
- Si no hay nombres para sortear, se muestra una alerta.

### 3. **Interacción con el Usuario**
- El sistema muestra dinámicamente la lista de amigos agregados y el resultado del sorteo.
- Al hacer un sorteo, se presenta un mensaje con el nombre del amigo seleccionado.

## Mejoras Futuras

- **Asignación múltiple**: Implementar la asignación de amigos secretos a todos los participantes, de modo que cada persona tenga un amigo secreto y nadie se sorteé a sí mismo.
- **Exportar resultados**: Permitir que los resultados del sorteo se descarguen o se compartan a través de correo electrónico o PDF.
- **Validación avanzada**: Mejorar la validación de nombres, como eliminar los espacios en blanco y permitir solo caracteres alfabéticos.
