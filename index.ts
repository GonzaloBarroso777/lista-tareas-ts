import * as readline from "readline";

// ----------------------
// Definiciones y Tipos
// ----------------------
interface Tarea {
  titulo: string;
  descripcion: string;
  estado: string;
  fechaCreacion: Date;
  vencimiento: string | null;
  dificultad: number;
}

// Lista global de tareas
let tareas: Tarea[] = [];

// ----------------------
// Utilidades
// ----------------------
function crearTarea(
  titulo: string,
  descripcion: string = "",
  vencimiento: string | null = null,
  dificultad: number = 1
): Tarea {
  return {
    titulo,
    descripcion,
    estado: "Pendiente",
    fechaCreacion: new Date(),
    vencimiento,
    dificultad,
  };
}

function mostrarDetalle(tarea: Tarea): string {
  const estrellas = "⭐".repeat(tarea.dificultad);
  return `
📌 ${tarea.titulo}
Estado: ${tarea.estado}
Fecha de creación: ${tarea.fechaCreacion.toLocaleString()}
Vencimiento: ${tarea.vencimiento || "No definido"}
Dificultad: ${estrellas}
Descripción: ${tarea.descripcion || "Sin descripción"}
  `;
}

// ----------------------
// Funciones de Menú
// ----------------------
function mostrarMenu(): void {
  console.log(`
¿Qué deseas hacer?
[1] Ver Mis Tareas
[2] Buscar una Tarea
[3] Agregar una Tarea
[0] Salir
`);
  rl.question("> ", (opcion) => {
    switch (opcion) {
      case "1":
        verTareas();
        break;
      case "2":
        buscarTarea();
        break;
      case "3":
        agregarTarea();
        break;
      case "0":
        console.log("👋 ¡Hasta luego!");
        rl.close();
        break;
      default:
        console.log("⚠️ Opción no válida");
        mostrarMenu();
    }
  });
}

function verTareas(): void {
  if (tareas.length === 0) {
    console.log("📭 No hay tareas cargadas.");
  } else {
    tareas.forEach((t, i) => {
      console.log(`[${i + 1}] ${t.titulo} - ${t.estado}`);
    });
  }
  mostrarMenu();
}

function buscarTarea(): void {
  rl.question("🔍 Ingrese el título de la tarea: ", (titulo) => {
    const tarea = tareas.find(
      (t) => t.titulo.toLowerCase() === titulo.toLowerCase()
    );
    if (tarea) {
      console.log(mostrarDetalle(tarea));
    } else {
      console.log("❌ No se encontró la tarea.");
    }
    mostrarMenu();
  });
}

function agregarTarea(): void {
  rl.question("📝 Ingrese el título de la tarea: ", (titulo) => {
    rl.question("📄 Ingrese una descripción (opcional): ", (descripcion) => {
      rl.question("⏰ Ingrese vencimiento (YYYY-MM-DD) o Enter: ", (vencimiento) => {
        rl.question("⭐ Dificultad (1=fácil, 2=medio, 3=difícil): ", (dif) => {
          const dificultad = parseInt(dif) || 1;
          const nueva = crearTarea(titulo, descripcion, vencimiento || null, dificultad);
          tareas.push(nueva);
          console.log("✅ Tarea agregada con éxito!");
          mostrarMenu();
        });
      });
    });
  });
}

// ----------------------
// Ejecución inicial
// ----------------------
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

mostrarMenu();
