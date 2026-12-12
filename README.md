# 🧩 Hirono Drag & Feel — Juego de Figuras y Emociones

<div align="center">
  <table style="border-collapse: collapse; border: 2px solid #8b5cf6; border-radius: 12px; overflow: hidden;">
    <tr>
      <td bgcolor="#2e1065" align="center" style="padding: 14px; border: 2px solid #8b5cf6;">
        <img src="/src/assets/hirono-readme.gif" alt="Banner Hirono Drag & Feel" width="540" />
      </td>
    </tr>
  </table>
  <br />
  <a href="https://github.com/annaLucian/Hirono-Drag-Feel">
    <img src="https://img.shields.io/badge/Repo-Hirono--Drag--Feel-7c3aed?style=for-the-badge&logo=github&logoColor=white" alt="Repositorio" />
  </a>
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript" />
  <img src="https://img.shields.io/badge/dnd--kit-Drag_%26_Drop-f59e0b?style=for-the-badge" alt="dnd-kit" />
  <img src="https://img.shields.io/badge/Vitest-Tested-6E9F18?style=for-the-badge&logo=vitest&logoColor=white" alt="Vitest" />
</div>

<br />

> **¡Bienvenidos a Hirono Drag & Feel!** Una aplicación web interactiva desarrollada en **React 19** y **TypeScript** donde emparejas figuras con sus zonas y emociones correspondientes, con mecánica adaptada según el dispositivo (**drag & drop** en escritorio y selección con modal en móvil) y respaldada por pruebas automatizadas con **Vitest** y **React Testing Library**. ✨

---

## 🛠️ Stack tecnológico

| Capa / Área           | Tecnologías                                                                                                                                                                                                                                                                                                                              |
| :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Core & UI**         | ![React](https://img.shields.io/badge/React_19-61DAFB?style=flat-square&logo=react&logoColor=black) ![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white) ![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white) |
| **Interacción**       | ![dnd-kit](https://img.shields.io/badge/@dnd--kit/core-111827?style=flat-square) ![dnd-kit Utilities](https://img.shields.io/badge/@dnd--kit/utilities-374151?style=flat-square)                                                                                                                                                         |
| **Pruebas & Calidad** | ![Vitest](https://img.shields.io/badge/Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white) ![Testing Library](https://img.shields.io/badge/Testing_Library-E33332?style=flat-square&logo=testinglibrary&logoColor=white) ![Git](https://img.shields.io/badge/Git-F05033?style=flat-square&logo=git&logoColor=white)             |

---

## ✨ Funcionalidades principales

- **Experiencia adaptativa por dispositivo (`useIsMobile`)**
    - **Escritorio:** arrastra y suelta las figuras (`DraggableFigure`) sobre las zonas objetivo (`DropItem`) usando `@dnd-kit/core`, con respuesta visual de arrastre y hover (`isOver`).

    - **Móvil:** toca una figura para abrir `MobileMatchModal`, resolver el emparejamiento de forma cómoda y revisar el avance en `MobileAlbumPreview`.

- **Zonas de emoción ricas en detalle (`DropItem` & `EmotionIcon`)**
    - Cada tarjeta de zona muestra título, código, frase emocional, pista, icono dinámico (`EmotionIcon`) y estado claro (`PENDIENTE` o `✓ LISTO`).

- **TypeScript sólido y datos de prueba mantenibles**
    - Uso de `satisfies` para validar objetos de prueba contra las interfaces sin perder literales ni tipado estricto, junto con factorías como `createProps` y mocks controlados de hooks.

---

## 🗂️ Estructura del proyecto

```text
src/
├── assets/
│   └── hirono-readme.gif
├── components/
│   └── board/
│       ├── DraggableFigure.tsx
│       ├── DropItem.tsx
│       └── EmotionIcon.tsx
├── hooks/
│   └── useIsMobile.ts
├── types/
│   ├── draggableFigureProps.ts
│   ├── dropItemProps.ts
│   └── emotionType.ts
├── utils/
│   └── dragStyle.ts
└── __tests__/
    ├── DraggableFigure.test.tsx
    ├── DropItem.test.tsx
    ├── MobileAlbumPreview.test.tsx
    └── MobileMatchModal.test.tsx

```

### 🛠️ ¿Cómo ponerlo en marcha en tu ordenador?

1. Clona este repositorio:

```

git clone [https://github.com/annaLucian/Hirono-Drag-Feel.git](https://github.com/annaLucian/Hirono-Drag-Feel.git)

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

Para asegurarnos de que la interfaz y las interacciones respondan bien en distintos escenarios, contamos con pruebas unitarias:

1. Para ejecutar las pruebas en tu terminal, solo escribe:

    ```

     npm test

    ```

Un proyecto hecho para aprender y practicar desarrollo web con React, TypeScript, diseño responsive y pruebas automatizadas. ¡A disfrutar del código! 🚀

```

```
