import { getMoviePosterUrl, getMovieBackdropUrl} from "../../utils/api.utils";
import { globalConfig } from "../../config";
import { fetchMoviesData } from "../../utils/api.utils";
import { getMovieDetailsUrl } from "../../utils/api.utils";


 export async function getMovieDetailData(movieId: number): Promise<any> {
  const baseUrl = getMovieDetailsUrl(movieId);
  // Añadimos el parámetro para traer créditos en la misma llamada
  const url = `${baseUrl}&append_to_response=credits`; 
  const data = await fetchMoviesData(url);
  return data;
}






export function movieDetailMapper(movieData: any): any {
  const { 
    id, title, overview, poster_path, backdrop_path, release_date, vote_average, credits 
  } = movieData;

  // 1. Buscamos al director dentro de "crew"
  const directorInfo = credits?.crew?.find((member: any) => member.job === "Director");

  // 2. Mapeamos los primeros 6 actores de "cast"
  const cast = credits?.cast?.slice(0, 6).map((actor: any) => ({
    name: actor.name,
    character: actor.character,
    photo: actor.profile_path ? getMoviePosterUrl(actor.profile_path, 200) : "URL_IMAGEN_POR_DEFECTO"
  })) ?? [];

  return {
    id,
    title: title ?? "Sin título",
    overview: overview ?? "No hay descripción disponible",
    poster: getMoviePosterUrl(poster_path, 400),
    backdrop: getMovieBackdropUrl(backdrop_path),
    year: getFormattedYear(release_date),
    rating: getFormattedRating(vote_average),
    // Datos del director
    director: directorInfo?.name ?? "Desconocido",
    directorPhoto: directorInfo?.profile_path ? getMoviePosterUrl(directorInfo.profile_path, 200) : null,
    // Listado de actores
    cast 
  };
}


function getFormattedYear(date: string): string {
  return date?.split("-").shift() ?? globalConfig.notAvailableValue;
}

function getFormattedRating(rating: string): string {
  return Number(rating).toFixed(1).toString() ?? globalConfig.notAvailableValue;
}

