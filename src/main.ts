import "./scss/style.scss";

import {listaPeliculas} from './components/movie-list/movie-list.ts'

import {getMovieDetailsUrl} from './utils/api.utils.ts'

listaPeliculas();

console.log(getMovieDetailsUrl(278));
