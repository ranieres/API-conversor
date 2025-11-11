
let myChart;

document.getElementById("btnBuscar").addEventListener("click", async () => {
  const montoCLP = parseFloat(document.getElementById("valorCLP").value);
  const moneda = document.getElementById("miSelect").value;
  const resultadoEl = document.getElementById("resultado");
  const graf = document.getElementById("myChart");

  try {
    const respuesta = await fetch(`https://mindicador.cl/api/${moneda}`);
    const datos = await respuesta.json();

    let valorMoneda = datos.serie[0].valor;

    const resultado = (montoCLP / valorMoneda).toFixed(2);
    resultadoEl.textContent = `Resultado: ${resultado} ${moneda}`;


    const historial = datos.serie.slice(0, 10).reverse();
    const labels = historial.map((item) =>
      new Date(item.fecha).toLocaleDateString("es-CL")
    );
    const valores = historial.map((item) => item.valor);

    // Destruir gráfico anterior
    if (myChart) myChart.destroy();

    // Crear nuevo gráfico
    myChart = new Chart(graf, {
      type: "line",
      data: {
        labels,
        datasets: [
          {
            label: `Historial últimos 10 días (${moneda.toUpperCase()})`,
            data: valores,
            borderColor: "rgba(255, 0, 0, 1)",
            backgroundColor: "rgba(255, 0, 0, 0.09)",
            borderWidth: 2,
            tension: 0.3,
            fill: true,
            pointRadius: 3,
            pointBackgroundColor: "white",
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            ticks: { color: "white" },
            grid: { color: "rgba(255, 255, 255, 1)" },
          },
          y: {
            ticks: { color: "white" },
            grid: { color: "rgba(255,255,255,0.2)" },
          },
        },
        plugins: {
          legend: {
            labels: { color: "white" },
          },
        },
      },
    });

  } catch (error) {
    resultadoEl.textContent = "Error al conectar con la API.";
    alert.error(error);
    console.error(error);
  }
});
