import { getElementByIdFrom } from "../../utils";
import { listaPeliculas } from "../movie-list/movie-list";





export function addDetailToolbar(): void {
  const appElement = getElementByIdFrom("app", "addMovieListToolbar");
  
  const detailToolbarWrapper = document.createElement("div");
  detailToolbarWrapper.className = "movie-toolbar-wrapper";
  detailToolbarWrapper.innerHTML = `
    <div id="movie-list-toolbar" class="container movie-toolbar">
      <div class="nav col-12 justify-content-between align-items-center">
        <div>
          <button type="button"  class="btn btn-icon">
            <img id = "return-button" src="left-arrow.svg" alt="volver" style="cursor: pointer;" />
          </button>
        </div>
      </div>
    </div>   
  `;

  // 1. PRIMERO: Añadimos el HTML al DOM para que el ID "return-btn" exista de verdad
  appElement.prepend(detailToolbarWrapper);

  // 2. SEGUNDO: Ahora que el botón existe en la página, le ponemos el listener
  addReturnButtonClickListener();
}

function addReturnButtonClickListener() {
  const element = getElementByIdFrom(
    "return-button",
    "addReturnButtonClickListener"
  );

  element.addEventListener("click", () => {
    console.log("Volviendo...");
    listaPeliculas(); // Te lleva a la Home y punto. Limpio y directo.
  });
}
