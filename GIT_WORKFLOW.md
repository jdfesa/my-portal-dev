# 📕 Guía de Flujo de Trabajo con Git (Básico y Práctico)

Esta guía documenta el flujo de trabajo diario de la industria para mantener buenas prácticas, orden y seguridad en el código. No necesitas saber comandos complejos, sino dominar estos que usarás el 99% del tiempo.

---

## 🧭 1. El Ciclo Diario (Paso a Paso)

Este es el proceso exacto que debes seguir cada vez que vayas a trabajar en una nueva tarea (un *feature* nuevo, arreglar un *bug*, etc.).

### Paso 1: Actualizar siempre tu código local
Antes de empezar a trabajar, asegúrate de tener la versión más reciente del código desde la nube.
```bash
git checkout main
git pull origin main
```
> **Nota:** `git checkout main` te lleva a la rama principal. `git pull` descarga los últimos cambios realizados por ti u otros desarrolladores.

### Paso 2: Crear tu propia rama de trabajo (Branch)
**Regla de Oro:** ¡Nunca trabajes directamente sobre `main`! Siempre crea una rama paralela. Así, si algo sale mal, tu proyecto principal sigue intacto.

```bash
git checkout -b feature/nombre-de-tu-tarea
```
> Ejemplos de nombres: `feature/boton-login`, `fix/error-pantalla-inicio`, `docs/actualizar-readme`.

### Paso 3: ¡A programar! y revisar el estado (`git status`)
Comienza a editar tus archivos, crea nuevos, etc. En cualquier momento, puedes preguntar a Git: "¿Qué archivos he modificado?".

```bash
git status
```
> Los archivos en **rojo** son los modificados pero aún no "preparados" (staged) para guardarse.

### Paso 4: Preparar los cambios (`git add`)
Cuando termines una parte lógica de tu código, debes decirle a Git qué archivos quieres incluir en tu próximo "punto de guardado".

```bash
# Para agregar un archivo específico:
git add nombre_del_archivo.js

# Para agregar TODOS los archivos modificados a la vez (usado frecuentemente):
git add .
```

### Paso 5: Crear el punto de guardado (`git commit`)
Ahora guardas los archivos preparados en tu historial local con un mensaje descriptivo.

```bash
git commit -m "feat: agregar botón de iniciar sesión en el header"
```
> 💡 **Convención de prefijos (Industry Standard):**
> * `feat:` (feature) Para una nueva funcionalidad.
> * `fix:` Para solucionar un error.
> * `docs:` Para cambios en la documentación (como el README).
> * `style:` Cambios visuales (CSS, formateo) que no afectan lógica.
> * `refactor:` Mejoras en código existente sin cambiar cómo funciona.

### Paso 6: Subir tu rama a la nube (`git push`)
Tus cambios están guardados en tu computadora, ahora envíalos a GitHub para respaldarlos o compartirlos.

```bash
# La primera vez que subes una rama nueva:
git push -u origin feature/nombre-de-tu-tarea

# Las siguientes veces estando en la misma rama, solo bastará con:
git push
```

---

## 🛠️ 2. Comandos de Supervivencia

Aquí hay algunos comandos que te salvarán la vida en el día a día.

### Ver en qué rama estoy o qué ramas existen
```bash
git branch
```

### Cambiar de una rama a otra (sin crearla)
```bash
# Cambiar a main
git checkout main

# Cambiar a una rama existente
git checkout feature/mi-rama
```
> *Nota:* Actualmente los programadores también usan `git switch nombre-de-la-rama` para cambiar de rama, pero `checkout` sigue siendo un estándar muy usado por costumbre.

### Ver el historial de los commits
```bash
git log

# O una versión más resumida y bonita (muy recomendada):
git log --oneline
```

---

## 🚀 Resumen Rápido (Tu Día a Día)

Si tuvieras que imprimir algo y pegarlo en tu monitor, sería esto:

1. `git checkout main` y `git pull` (Actualizo lo viejo a su última versión)
2. `git checkout -b feature/mi-tarea` (Creo mi propio espacio de trabajo seguro)
3. *... Escribo mi código, pruebo el portal ...*
4. `git status` (Miro qué archivos toqué y verifico que no hay cosas que no debería subir)
5. `git add .` (Preparo absolutamente todo lo que cambié)
6. `git commit -m "feat: mi mensaje descriptivo"` (Guardo esos cambios oficialmente)
7. `git push -u origin feature/mi-tarea` (Respaldo mis cambios en la nube de GitHub)
