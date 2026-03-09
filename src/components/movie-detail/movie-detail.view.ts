import {getAppElement} from '../../utils';
import { getMovieDetailData } from './movie-detail.api';
import {movieDetailMapper} from './movie-detail.api';

import { addDetailToolbar } from './movie-detail.toolbar';


export async function showMovieDetailView(id: number) {
    const rawData = await getMovieDetailData(id);
    const movie = movieDetailMapper(rawData); // Tu mapper que ya tiene backdrop y poster

    const app = getAppElement();
    app.innerHTML = ''; 

    // 1. Reutilizamos la Toolbar (puedes crear una específica luego)
    // Modificamos el botón de la toolbar para que sea un "Volver" (opcional)

    // 2. Construimos el bloque de detalles con las clases de tu CSS
    const detailHTML = `
      <div class="movie-details" style="background-image: url('${movie.backdrop}')">
        <div class="movie-backdrop-overlay">
          <div class="container py-5"> 
            <div class="row">
              <div class="col-md-4">
                <img src="${movie.poster}" class="movie-poster img-fluid" alt="${movie.title}">
              </div>
              <div class="col-md-8">
                <h1 class="movie-title">${movie.title} (${movie.year})</h1>
                <p class="movie-data">⭐ ${movie.rating} | 🕒 ${rawData.runtime} min</p>
                <p class="movie-data">📅 ${movie.year}</p>
                <p class="movie-data">🎬 ${rawData.genres.map((g: any) => g.name).join(", ")}</p>
                
                <div class="movie-overview-container mt-4">
                  <h2 class="movie-overview-title">Sinopsis</h2>
                  <p class="movie-overview">${movie.overview}</p>
                </div>

                <div class="movie-overview-container mt-4">
                  <h2 class="movie-overview-title">Director</h2>
                  <p class="movie-overview">${movie.director}</p>
                  <img src="${movie.directorPhoto}" class="director-photo img-fluid rounded-circle" alt="${movie.director}">
                </div>

              </div>
            </div>
          </div>
        </div>
       
            <div class="movie-backdrop-overlay">
                <h2 class="cast-title mb-4">Reparto Principal</h2>
                <div class="row">
                    ${movie.cast.map((actor: any) => `
                        <div class="col-md-2 col-sm-4 mb-4 text-center">
                            <img src="${actor.photo}" class="cast-photo img-fluid rounded-circle mb-2" alt="${actor.name}">
                            <h5 class="cast-name">${actor.name}</h5>
                            <p class="cast-character">${actor.character}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        
      </div>
    `;

    app.innerHTML += detailHTML;
    
    addDetailToolbar(); 
}


