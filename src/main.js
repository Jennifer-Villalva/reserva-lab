
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap';
import './style.css';

// ========================================
// 1. CATÁLOGO DE ESPACIOS
// ========================================

const espacios = [
  {
    id: 1,
    nombre: 'Sala de cómputo',
    categoria: 'Laboratorio',
    capacidad: 30,
    equipamiento: '30 computadoras, proyector y WiFi',
    tarifa: 12
  },
  {
    id: 2,
    nombre: 'Auditorio pequeño',
    categoria: 'Auditorio',
    capacidad: 50,
    equipamiento: 'Proyector, sonido y micrófonos',
    tarifa: 20
  },
  {
    id: 3,
    nombre: 'Sala de reuniones',
    categoria: 'Reunión',
    capacidad: 12,
    equipamiento: 'Mesa, pantalla y WiFi',
    tarifa: 8
  },
  {
    id: 4,
    nombre: 'Laboratorio de redes',
    categoria: 'Laboratorio',
    capacidad: 25,
    equipamiento: 'Routers, switches y computadoras',
    tarifa: 15
  },
  {
    id: 5,
    nombre: 'Cabina de grabación',
    categoria: 'Audiovisual',
    capacidad: 5,
    equipamiento: 'Micrófonos y aislamiento acústico',
    tarifa: 10
  }
];

// ========================================
// 2. ESTADO Y ALMACENAMIENTO
// ========================================

let reservas = [];

try {
  reservas = JSON.parse(
    localStorage.getItem('reservasReservaLab')
  ) || [];
} catch {
  reservas = [];
}

function guardarReservas() {
  localStorage.setItem(
    'reservasReservaLab',
    JSON.stringify(reservas)
  );
}

// ========================================
// 3. ESTRUCTURA PRINCIPAL
// ========================================

document.querySelector('#app').innerHTML = `
  <nav class="navbar navbar-expand-lg navbar-dark">
    <div class="container">
      <a class="navbar-brand fw-bold" href="#">
        ReservaLab
      </a>
      <span class="text-white small">
        Gestión de espacios académicos
      </span>
    </div>
  </nav>

  <main class="container py-5">

    <section class="text-center mb-4">
      <h1>Bienvenido a ReservaLab</h1>
      <p class="text-secondary">
        Reserva espacios académicos de manera rápida y sencilla.
      </p>
    </section>

    <div class="alert alert-primary text-center">
      Encuentra el espacio ideal para tus actividades académicas.
    </div>

    <!-- CATÁLOGO -->

    <section class="mb-5">
      <h2 class="section-title mb-3">
        Catálogo de espacios
      </h2>

      <div class="row g-3 mb-4">

        <div class="col-md-6">
          <input
            type="search"
            id="busqueda"
            class="form-control"
            placeholder="Buscar espacio..."
          >
        </div>

        <div class="col-md-3">
          <select id="categoria" class="form-select">
            <option value="">Todas las categorías</option>
            <option value="Laboratorio">Laboratorio</option>
            <option value="Auditorio">Auditorio</option>
            <option value="Reunión">Reunión</option>
            <option value="Audiovisual">Audiovisual</option>
          </select>
        </div>

        <div class="col-md-3">
          <select id="capacidad" class="form-select">
            <option value="0">Cualquier capacidad</option>
            <option value="5">Desde 5 personas</option>
            <option value="10">Desde 10 personas</option>
            <option value="20">Desde 20 personas</option>
            <option value="30">Desde 30 personas</option>
          </select>
        </div>

      </div>

      <div class="row g-4" id="catalogo"></div>
    </section>

    <!-- FORMULARIO DE RESERVAS -->

    <section class="mb-5" id="seccionReserva">

      <h2 class="section-title mb-3">
        Realizar una reserva
      </h2>

      <div class="card shadow-sm">
        <div class="card-body p-4">

          <form id="formReserva">

            <div class="row g-3">

              <div class="col-md-6">
                <label class="form-label">
                  Espacio académico
                </label>

                <select
                  id="espacioReserva"
                  class="form-select"
                  required
                >
                  <option value="">Selecciona un espacio</option>
                </select>
              </div>

              <div class="col-md-6">
                <label class="form-label">Fecha</label>

                <input
                  type="date"
                  id="fechaReserva"
                  class="form-control"
                  required
                >
              </div>

              <div class="col-md-6">
                <label class="form-label">
                  Cantidad de horas
                </label>

                <input
                  type="number"
                  id="horas"
                  class="form-control"
                  min="1"
                  max="12"
                  value="2"
                  required
                >
              </div>

              <div class="col-md-6">
                <label class="form-label">Turno</label>

                <select id="turno" class="form-select">
                  <option value="diurno">Diurno (sin recargo)</option>
                  <option value="nocturno">Nocturno (+15%)</option>
                  <option value="finSemana">Fin de semana (+20%)</option>
                </select>
              </div>

              <div class="col-12">
                <div class="form-check">
                  <input
                    class="form-check-input"
                    type="checkbox"
                    id="extra"
                  >

                  <label class="form-check-label" for="extra">
                    Equipamiento adicional (+10%)
                  </label>
                </div>
              </div>

            </div>

            <!-- RESUMEN DEL CÁLCULO -->

            <div class="calculo-box mt-4">

              <h5 class="fw-bold mb-3">
                Resumen de la reserva
              </h5>

              <div class="d-flex justify-content-between mb-2">
                <span>Subtotal:</span>
                <strong id="subtotal">$0.00</strong>
              </div>

              <div class="d-flex justify-content-between mb-2">
                <span>Recargos:</span>
                <strong id="recargos">$0.00</strong>
              </div>

              <hr>

              <div class="d-flex justify-content-between">
                <h4>Total:</h4>
                <h4 class="text-primary" id="total">$0.00</h4>
              </div>

            </div>

            <div id="mensajeValidacion" class="mt-3"></div>

            <button
              type="submit"
              class="btn btn-primary mt-3"
            >
              Registrar reserva
            </button>

          </form>

        </div>
      </div>
    </section>

    <!-- LISTA DE RESERVAS -->

    <section class="mb-5">

      <h2 class="section-title mb-3">
        Reservas registradas
      </h2>

      <div class="card shadow-sm">

        <div class="card-body">

          <div class="table-responsive">

            <table class="table table-hover align-middle">

              <thead class="table-primary">
                <tr>
                  <th>Espacio</th>
                  <th>Fecha</th>
                  <th>Horas</th>
                  <th>Turno</th>
                  <th>Total</th>
                  <th>Acción</th>
                </tr>
              </thead>

              <tbody id="listaReservas"></tbody>

            </table>

          </div>

          <div id="estadoVacio" class="text-center py-4">
            <h5 class="text-secondary">
              Todavía no hay reservas registradas.
            </h5>
            <p class="text-muted">
              Cuando registres una reserva aparecerá aquí.
            </p>
          </div>

        </div>
      </div>
    </section>

    <footer class="text-center py-4">
      <p class="text-secondary mb-0">
        ReservaLab © 2026 | Sistema de reservas académicas
      </p>
    </footer>

  </main>
`;

// ========================================
// 4. REFERENCIAS A LOS ELEMENTOS
// ========================================

const catalogo = document.querySelector('#catalogo');
const selectorEspacio = document.querySelector('#espacioReserva');
const fechaInput = document.querySelector('#fechaReserva');
const horasInput = document.querySelector('#horas');
const turnoInput = document.querySelector('#turno');
const extraInput = document.querySelector('#extra');
const mensaje = document.querySelector('#mensajeValidacion');

// ========================================
// 5. CONFIGURAR FECHA MÍNIMA
// ========================================

const hoy = new Date();

const fechaLocal = new Date(
  hoy.getTime() - hoy.getTimezoneOffset() * 60000
).toISOString().split('T')[0];

fechaInput.min = fechaLocal;

// ========================================
// 6. CARGAR ESPACIOS EN EL SELECTOR
// ========================================

espacios.forEach(espacio => {
  selectorEspacio.innerHTML += `
    <option value="${espacio.id}">
      ${espacio.nombre} - $${espacio.tarifa}/hora
    </option>
  `;
});

// ========================================
// 7. MOSTRAR Y FILTRAR CATÁLOGO
// ========================================

function mostrarEspacios() {

  const texto = document.querySelector('#busqueda')
    .value.toLowerCase();

  const categoria = document.querySelector('#categoria').value;

  const capacidad = Number(
    document.querySelector('#capacidad').value
  );

  const filtrados = espacios.filter(espacio => {

    const coincideNombre =
      espacio.nombre.toLowerCase().includes(texto);

    const coincideCategoria =
      categoria === '' || espacio.categoria === categoria;

    const coincideCapacidad =
      espacio.capacidad >= capacidad;

    return coincideNombre &&
      coincideCategoria &&
      coincideCapacidad;
  });

  if (filtrados.length === 0) {
    catalogo.innerHTML = `
      <div class="col-12">
        <div class="alert alert-warning text-center">
          No se encontraron espacios disponibles.
        </div>
      </div>
    `;
    return;
  }

  catalogo.innerHTML = filtrados.map(espacio => `
    <div class="col-md-6 col-lg-4">

      <div class="card espacio-card shadow-sm h-100">

        <div class="card-body">

          <span class="badge bg-primary mb-3">
            ${espacio.categoria}
          </span>

          <h5 class="card-title">
            ${espacio.nombre}
          </h5>

          <p>
            <strong>Capacidad:</strong>
            ${espacio.capacidad} personas
          </p>

          <p>
            <strong>Equipamiento:</strong>
            ${espacio.equipamiento}
          </p>

          <h5 class="text-primary">
            $${espacio.tarifa.toFixed(2)} por hora
          </h5>

          <span class="badge bg-success">
            Disponible
          </span>

          <button
            class="btn btn-outline-primary btn-sm d-block mt-3"
            data-reservar="${espacio.id}"
          >
            Reservar espacio
          </button>

        </div>
      </div>
    </div>
  `).join('');
}

document.querySelector('#busqueda')
  .addEventListener('input', mostrarEspacios);

document.querySelector('#categoria')
  .addEventListener('change', mostrarEspacios);

document.querySelector('#capacidad')
  .addEventListener('change', mostrarEspacios);

catalogo.addEventListener('click', event => {
  const boton = event.target.closest('[data-reservar]');

  if (!boton) return;

  selectorEspacio.value = boton.dataset.reservar;

  document.querySelector('#seccionReserva').scrollIntoView({
    behavior: 'smooth'
  });

  calcularReserva();
});

mostrarEspacios();

// ========================================
// 8. CÁLCULOS AUTOMÁTICOS
// ========================================

function obtenerCalculo() {

  const espacio = espacios.find(
    e => e.id === Number(selectorEspacio.value)
  );

  const horas = Number(horasInput.value);

  if (!espacio || !Number.isInteger(horas) ||
      horas < 1 || horas > 12) {
    return {
      subtotal: 0,
      recargos: 0,
      total: 0
    };
  }

  const subtotal = espacio.tarifa * horas;

  let porcentaje = 0;

  if (turnoInput.value === 'nocturno') {
    porcentaje += 0.15;
  }

  if (turnoInput.value === 'finSemana') {
    porcentaje += 0.20;
  }

  if (extraInput.checked) {
    porcentaje += 0.10;
  }

  const recargos = subtotal * porcentaje;

  return {
    subtotal,
    recargos,
    total: subtotal + recargos
  };
}

function calcularReserva() {

  const calculo = obtenerCalculo();

  document.querySelector('#subtotal').textContent =
    `$${calculo.subtotal.toFixed(2)}`;

  document.querySelector('#recargos').textContent =
    `$${calculo.recargos.toFixed(2)}`;

  document.querySelector('#total').textContent =
    `$${calculo.total.toFixed(2)}`;
}

selectorEspacio.addEventListener('change', calcularReserva);
horasInput.addEventListener('input', calcularReserva);
turnoInput.addEventListener('change', calcularReserva);
extraInput.addEventListener('change', calcularReserva);

calcularReserva();

// ========================================
// 9. REGISTRAR UNA RESERVA
// ========================================

document.querySelector('#formReserva')
  .addEventListener('submit', event => {

    event.preventDefault();

    const espacio = espacios.find(
      e => e.id === Number(selectorEspacio.value)
    );

    const horas = Number(horasInput.value);
    const fecha = fechaInput.value;

    if (!espacio || !fecha ||
        !Number.isInteger(horas) ||
        horas < 1 || horas > 12 ||
        fecha < fechaLocal) {

      mensaje.innerHTML = `
        <div class="alert alert-danger">
          Verifica los campos. Selecciona un espacio,
          una fecha válida y entre 1 y 12 horas.
        </div>
      `;

      return;
    }

    const calculo = obtenerCalculo();

    const reserva = {
      id: Date.now(),
      espacio: espacio.nombre,
      fecha,
      horas,
      turno: turnoInput.options[turnoInput.selectedIndex].text,
      subtotal: calculo.subtotal,
      recargos: calculo.recargos,
      total: calculo.total
    };

    reservas.push(reserva);

    guardarReservas();

    mostrarReservas();

    mensaje.innerHTML = `
      <div class="alert alert-success">
        ¡Reserva registrada correctamente!
      </div>
    `;

    event.target.reset();

    horasInput.value = 2;

    calcularReserva();
  });

// ========================================
// 10. MOSTRAR RESERVAS
// ========================================

function mostrarReservas() {

  const lista = document.querySelector('#listaReservas');
  const estadoVacio = document.querySelector('#estadoVacio');

  if (reservas.length === 0) {

    lista.innerHTML = '';

    estadoVacio.classList.remove('d-none');

    return;
  }

  estadoVacio.classList.add('d-none');

  lista.innerHTML = reservas.map(reserva => `
    <tr>

      <td>${reserva.espacio}</td>

      <td>${reserva.fecha}</td>

      <td>${reserva.horas}</td>

      <td>${reserva.turno}</td>

      <td class="fw-bold text-primary">
        $${Number(reserva.total).toFixed(2)}
      </td>

      <td>
        <button
          class="btn btn-danger btn-sm"
          data-eliminar="${reserva.id}"
        >
          Cancelar
        </button>
      </td>

    </tr>
  `).join('');
}

// ========================================
// 11. CANCELAR RESERVAS
// ========================================

document.querySelector('#listaReservas')
  .addEventListener('click', event => {

    const boton = event.target.closest('[data-eliminar]');

    if (!boton) return;

    const id = Number(boton.dataset.eliminar);

    reservas = reservas.filter(
      reserva => reserva.id !== id
    );

    guardarReservas();

    mostrarReservas();
  });

// ========================================
// 12. INICIAR LISTA DE RESERVAS
// ========================================

mostrarReservas();
