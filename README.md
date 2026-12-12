# 🧩 Juego de Figuras y Emociones — React & dnd-kit

<div align="center" style="width: 100%; background:#9d81d3">
  <table style="width: 100%; background:#9d81d3">
    <tr>
      <td bgcolor="#4c1d95" align="center" style="background:#9d81d3; border: 2px solid #8b5cf6; border-radius: 12px; width: 100%;">
        <img src="/src/assets/hirono-readme.gif" alt="Banner del Juego de Figuras y Emociones" width="520" />
      </td>
    </tr>
  </table>
</div>

¡Bienvenidos! Una aplicación web interactiva desarrollada en **React 19** y **TypeScript** donde los jugadores emparejan figuras con sus respectivas zonas y emociones, adaptando la experiencia de juego según el dispositivo (**drag & drop** en escritorio y selección con modal en móvil) y respaldada por pruebas con **Vitest** y **React Testing Library**. ✨

### 🛠️ ¿Qué tecnologías usamos aquí?

- **Lenguajes & Framework**<br><br>
  <img src="https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white" />

- **Drag & Drop y Estilos**<br><br>
  <img src="https://img.shields.io/badge/dnd--kit-000000?style=for-the-badge&logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" />

- **Testing & Control de versiones**<br><br>
  <img src="https://img.shields.io/badge/Vitest-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" />
  <img src="https://img.shields.io/badge/Testing_Library-E33332?style=for-the-badge&logo=testinglibrary&logoColor=white" />
  <img src="https://img.shields.io/badge/Git-F05033?style=for-the-badge&logo=git&logoColor=white" />

### ✨ Funcionalidades principales

- **Experiencia adaptativa por dispositivo (`useIsMobile`):** - **Escritorio:** arrastra y suelta las figuras (`DraggableFigure`) sobre las zonas de emoción (`DropItem`) con `@dnd-kit/core`. - **Móvil:** toca una figura para abrir `MobileMatchModal`, resolver el emparejamiento y revisar el progreso en `MobileAlbumPreview`.

- **Tarjetas de zona con pistas e iconos:** cada zona muestra su título, código, frase de emoción, pista, estado (`PENDIENTE` / `✓ LISTO`) e icono (`EmotionIcon`).

- **Tipado estricto y mocks limpios:** uso de TypeScript con `satisfies` y fábricas de props (`createProps`) para mantener los datos de prueba alineados con los tipos reales.

### 🛠️ ¿Cómo ponerlo en marcha en tu ordenador?

1. Clona este repositorio:

```
git clone [https://github.com/annaLucian/Hirono-Drag-Feel.gitt](https://github.com/annaLucian/Hirono-Drag-Feel.git)

```

2. Entra a la carpeta del proyecto e instala las dependencias:

```
cd Hirono-Drag-Feel
npm install

```

3.  Arranca el proyecto:
    3.1. Compila TypeScript en modo observación:

            ```
            npx tsc --w

            ```

    3.2. Inicia el servidor de desarrollo local:

            ```
                    npm run dev

            ```

¡Y listo! Ya podrás abrir la web en tu navegador y empezar a jugar. 🌟

### 🛠️ 🧪 Pruebas automáticas (Tests)

Para asegurarnos de que la interfaz y las interacciones respondan bien en distintos escenarios, contamos con pruebas unitarias y de comportamiento cubriendo:

1. Para ejecutar las pruebas en tu terminal, solo escribe:

    ```

     npm test

    ```

Un proyecto hecho para aprender y practicar desarrollo web con React, TypeScript, diseño responsive y pruebas automatizadas. ¡A disfrutar del código! 🚀
