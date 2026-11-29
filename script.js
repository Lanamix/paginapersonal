

/* =====================================
   ACORDEON DE INTERESES
===================================== */

const acordeones = document.querySelectorAll(".acordeon-titulo");

acordeones.forEach((boton) => {

    boton.addEventListener("click", function () {

        const elemento = this.closest(".acordeon-item");
        const estabaAbierto = elemento.classList.contains("activo");

        // Cerrar los demás apartados
        document.querySelectorAll(".acordeon-item").forEach((item) => {

            item.classList.remove("activo");

            item.querySelector(".icono").textContent = "＋";

        });

        // Abrir el apartado seleccionado
        if (!estabaAbierto) {

            elemento.classList.add("activo");

            this.querySelector(".icono").textContent = "－";

        }

    });

});

