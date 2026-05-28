# DigitalHoa, Bulk Renamer

DigitalHoa nace de un problema personal: ser un auténtico diógenes digital.

Series, anime, colecciones de libros, imágenes, renders, proyectos y descargas terminaron acumulándose en carpetas caóticas con nombres imposibles de organizar manualmente.

Después de perder demasiadas horas renombrando archivos uno por uno, decidí construir una herramienta que hiciera el proceso más rápido, flexible y reutilizable.

DigitalHoa es una aplicación de escritorio enfocada en el renombramiento masivo de archivos mediante templates personalizadas.

Built with:
- Tauri
- React
- TypeScript
- Tailwind CSS
- Rust

---

## Objective

This project started as a way to:
- explore desktop development,
- learn Rust and native runtimes,
- interact with the filesystem outside the browser sandbox,
- and build a real utility application instead of another CRUD web app.

The goal is to create a modern and lightweight bulk file renaming tool for Windows.

---

## Current Features

- Native desktop application
- File selection dialog
- React + Tauri integration

---

## Planned Features

- Batch file renaming
- Template-based renaming
- File rename preview
- Incremental numbering
- Undo rename operations
- Drag & drop support
- Regex support

---

## Tech Stack

### Frontend
- React
- TypeScript
- Tailwind CSS
- Vite

### Native/Desktop
- Tauri
- Rust

---

## Development

### Install dependencies

```bash
pnpm install
```

### Run desktop app

```bash
pnpm tauri dev
```

### Build application

```bash
pnpm tauri build
```

---

## Learning Goals

This project is also being used to learn:
- Rust basics
- Tauri architecture
- Native desktop capabilities
- Filesystem access
- Runtime permissions
- Frontend ↔ native communication

---

## License

MIT
