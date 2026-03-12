const Inicio = document.getElementById('Inicio')
const Calendar = document.getElementById('Calendar')
const Cursos = document.getElementById('Cursos')
const Tareas = document.getElementById('Tareas')
const Cosas = document.getElementById('Cosas')

Inicio.addEventListener("click",()=>{
Cosas.innerHTML = `
<h1>Inicio</h1>

<p>Bienvenido a tu aula virtual.</p>

<div class="cursos-container">

<div class="curso-card">
<h3>Matematica</h3>
<p>Proxima tarea: Ecuaciones</p>
</div>

<div class="curso-card">
<h3>Ciudadania</h3>
<p>Proxima tarea: Que es la ciudadania</p>
</div>

<div class="curso-card">
<h3>Programacion</h3>
<p>Proxima tarea: Ejercicios</p>
</div>

</div>
`
})

Calendar.addEventListener("click",()=>{
Cosas.innerHTML = `
<h1>Calendario</h1>

<div class="curso-card">
<h3>10 Marzo</h3>
<p>Entrega tarea de Matematica</p>
</div>

<div class="curso-card">
<h3>12 Marzo</h3>
<p>Examen de Ciudadania</p>
</div>

<div class="curso-card">
<h3>15 Marzo</h3>
<p>Proyecto de Programacion</p>
</div>
`
})

Cursos.addEventListener("click",()=>{
Cosas.innerHTML = `
<h1>Cursos</h1>

<div class="cursos-container">

<div class="curso-card">
<h3>Matematica</h3>
<p>Profesor: Vidal</p>
<p>3 tareas</p>
</div>

<div class="curso-card">
<h3>Ciudadania</h3>
<p>Profesor: Boher</p>
<p>2 tareas</p>
</div>

<div class="curso-card">
<h3>Programación</h3>
<p>Profesor: Postai</p>
<p>5 tareas</p>
</div>

</div>
`
})

Tareas.addEventListener("click",()=>{
Cosas.innerHTML = `
<h1>Tareas</h1>

<div class="curso-card">
<h3>Matemática</h3>
<p>Resolver ecuaciones</p>
<button>Marcar como hecha</button>
</div>

<div class="curso-card">
<h3>Ciudadania</h3>
<p>Resolver actividad</p>
<button>Marcar como hecha</button>
</div>

<div class="curso-card">
<h3>Programación</h3>
<p>Resolver ejercicios</p>
<button>Marcar como hecha</button>
</div>
`
})