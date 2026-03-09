(function(){const i=document.createElement("link").relList;if(i&&i.supports&&i.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const l of r.addedNodes)l.tagName==="LINK"&&l.rel==="modulepreload"&&n(l)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();function d(e,i){const t=document.querySelector(`#${e}`);if(t===null)throw new Error(`Error(${i}): element id '${e}' not found.`);return t}function f(){return d("app")}var v=(e=>(e.NowPlaying="now_playing",e.Popular="popular",e.TopRated="top_rated",e.Upcoming="upcoming",e))(v||{}),p=(e=>(e.Grid="grid",e.Row="row",e))(p||{});const a={notAvailableValue:"(No disponible)",defaultMovieListType:v.NowPlaying},s={apiKey:"15d2ea6d0dc1d476efbca3eba2b9bbfb",langIso:"es-ES",baseUrl:"https://api.themoviedb.org/3/",posterBaseUrl:"http://image.tmdb.org/t/p",backdropBaseUrl:"https://www.themoviedb.org/t/p/w1920_and_h800_multi_faces"};function g(e,i=400){return`${s.posterBaseUrl}/w${i}/${e}`}function R(e){return`${s.backdropBaseUrl}${e}`}function O(e,i=1){let t=s.baseUrl;return t+=`movie/${e}`,t+=`?language=${s.langIso}`,t+=`&api_key=${s.apiKey}`,t+=`&page=${i}`,console.log("URL GENERADA:",t),t}function h(e){let i=s.baseUrl;return i+=`movie/${e}`,i+=`?language=${s.langIso}`,i+=`&api_key=${s.apiKey}`,i}async function y(e){const t=await(await fetch(e)).json();if(t?.success===!1)throw new Error(`Error: ${t?.status_message??"something whent wrong"}`);return console.log(t),t}function G(e){const{id:i,title:t,overview:n,poster_path:o,release_date:r,vote_average:l}=e;return{id:i,title:t??a.notAvailableValue,overview:n??a.notAvailableValue,poster:o??a.notAvailableValue,year:S(r),rating:V(l)}}function S(e){return e?.split("-").shift()??a.notAvailableValue}function V(e){return Number(e).toFixed(1).toString()??a.notAvailableValue}async function E(e,i=1){const t=O(e,i);return(await y(t)).results.map(o=>G(o))}function L(){const e=document.createElement("div");return e.id="movie-list-container",e.className="container",e}function w(e,i){const t=H();if(Array.isArray(e))e.forEach(n=>{const r=i===p.Grid?I(n):x(n);t.appendChild(r)});else{const n=document.createElement("p");n.textContent="Ha ocurrido un error, inténtelo más tarde.",console.error('Error(createMovieListElement): "movies" no valid type (expected array).')}return t}function H(){const e=document.createElement("div");return e.className="row",e}function I(e){const i=document.createElement("div");return i.className="movie-grid col-lg-3 col-md-4 col-sm-6",i.appendChild(M(e.poster,e.id)),i.appendChild(C(e.title)),i.appendChild($(e.rating,e.year)),i.appendChild(T(e.overview)),i}function x(e){const i=document.createElement("div");i.className="movie-list";const t=document.createElement("div");t.className="row";const n=document.createElement("div");n.className="col-1";const o=document.createElement("div");return o.className="col-11",t.appendChild(n),t.appendChild(o),i.appendChild(t),n.appendChild(M(e.poster,e.id)),o.appendChild(C(e.title)),o.appendChild($(e.rating,e.year)),o.appendChild(T(e.overview)),i}function M(e,i){const t=document.createElement("img");t.className="movie-poster";const n="https://image.tmdb.org/t/p/w400";return t.src=`${n}${e}`,t.alt="Poster de la película",t.dataset.movieId=i.toString(),t}function C(e){const i=document.createElement("h3");return i.textContent=e,i}function $(e,i){const t=document.createElement("p");return t.className="movie-data",t.textContent=`Rating: ${e} | Year: ${i}`,t}function T(e){const i=document.createElement("p");return i.className="movie-overview",i.textContent=e,i}async function B(e){const t=`${h(e)}&append_to_response=credits`;return await y(t)}function F(e){const{id:i,title:t,overview:n,poster_path:o,backdrop_path:r,release_date:l,vote_average:P,credits:b}=e,u=b?.crew?.find(m=>m.job==="Director"),k=b?.cast?.slice(0,6).map(m=>({name:m.name,character:m.character,photo:m.profile_path?g(m.profile_path,200):"URL_IMAGEN_POR_DEFECTO"}))??[];return{id:i,title:t??"Sin título",overview:n??"No hay descripción disponible",poster:g(o,400),backdrop:R(r),year:j(l),rating:K(P),director:u?.name??"Desconocido",directorPhoto:u?.profile_path?g(u.profile_path,200):null,cast:k}}function j(e){return e?.split("-").shift()??a.notAvailableValue}function K(e){return Number(e).toFixed(1).toString()??a.notAvailableValue}function Y(){const e=d("app","addMovieListToolbar"),i=document.createElement("div");i.className="movie-toolbar-wrapper",i.innerHTML=`
    <div id="movie-list-toolbar" class="container movie-toolbar">
      <div class="nav col-12 justify-content-between align-items-center">
        <div>
          <button type="button"  class="btn btn-icon">
            <img id = "return-button" src="left-arrow.svg" alt="volver" style="cursor: pointer;" />
          </button>
        </div>
      </div>
    </div>   
  `,e.prepend(i),q()}function q(){d("return-button","addReturnButtonClickListener").addEventListener("click",()=>{console.log("Volviendo..."),A()})}async function W(e){const i=await B(e),t=F(i),n=f();n.innerHTML="";const o=`
      <div class="movie-details" style="background-image: url('${t.backdrop}')">
        <div class="movie-backdrop-overlay">
          <div class="container py-5"> 
            <div class="row">
              <div class="col-md-4">
                <img src="${t.poster}" class="movie-poster img-fluid" alt="${t.title}">
              </div>
              <div class="col-md-8">
                <h1 class="movie-title">${t.title} (${t.year})</h1>
                <p class="movie-data">⭐ ${t.rating} | 🕒 ${i.runtime} min</p>
                <p class="movie-data">📅 ${t.year}</p>
                <p class="movie-data">🎬 ${i.genres.map(r=>r.name).join(", ")}</p>
                
                <div class="movie-overview-container mt-4">
                  <h2 class="movie-overview-title">Sinopsis</h2>
                  <p class="movie-overview">${t.overview}</p>
                </div>

                <div class="movie-overview-container mt-4">
                  <h2 class="movie-overview-title">Director</h2>
                  <p class="movie-overview">${t.director}</p>
                  <img src="${t.directorPhoto}" class="director-photo img-fluid rounded-circle" alt="${t.director}">
                </div>

              </div>
            </div>
          </div>
        </div>
       
            <div class="movie-backdrop-overlay">
                <h2 class="cast-title mb-4">Reparto Principal</h2>
                <div class="row">
                    ${t.cast.map(r=>`
                        <div class="col-md-2 col-sm-4 mb-4 text-center">
                            <img src="${r.photo}" class="cast-photo img-fluid rounded-circle mb-2" alt="${r.name}">
                            <h5 class="cast-name">${r.name}</h5>
                            <p class="cast-character">${r.character}</p>
                        </div>
                    `).join("")}
                </div>
            </div>
        
      </div>
    `;n.innerHTML+=o,Y()}async function _(){let e=document.getElementById("movie-list-container");e===null&&(e=L(),f().appendChild(e)),e.innerHTML="",e.appendChild(w(c.currentMovieListData,c.currentMovieListLayout))}const c={currentMovieListType:a.defaultMovieListType,currentMovieListLayout:p.Grid,currentMovieListData:[]};async function N(e){c.currentMovieListType=e,c.currentMovieListData=await E(c.currentMovieListType),_()}function D(e){e!==c.currentMovieListLayout&&(c.currentMovieListLayout=e,_())}function z(){d("movie-grid-btn","addMovieGridModeClickListener").addEventListener("click",()=>{D(p.Grid)})}function J(){d("movie-list-btn","addMovieListModeClickListener").addEventListener("click",()=>{D(p.Row)})}function U(){d("movie-type-select","addMovieTypeSelectChangeListener").addEventListener("change",Q)}async function Q(e){const t=e.target?.value;if(!Object.values(v).includes(t))throw new Error(`Error(selectChangeEventHandler): ${t} is not a MovieListType`);N(t)}function X(e){e.addEventListener("click",i=>{const t=i.target;if(t?.className==="movie-poster"&&t?.hasAttribute("data-movie-id")){console.log("id",t.getAttribute("data-movie-id"));const n=t?.getAttribute("data-movie-id")??"";n?.length>0&&W(Number(n))}})}function Z(){const e=d("app","addMovieListToolbar"),i=document.createElement("div");i.className="movie-toolbar-wrapper",i.innerHTML=`
    <div id="movie-list-toolbar" class="container movie-toolbar">
      <div class="nav col-12 justify-content-between align-items-center">
        <div>
          <!-- grid icon button -->
          <button type="button" id="movie-grid-btn" class="btn btn-icon">
            <img src="grid-layout.svg" alt="grid movies" />
          </button>

          <!-- list icon button -->
          <button type="button" id="movie-list-btn" class="btn btn-icon">
            <img src="list-layout.svg" alt="list movies" />
          </button>
        </div>
        <div>
          <!-- list type select -->
          <select
            id="movie-type-select"
            class="form-select"
            aria-label="Movie list type"
          >
            <option selected value="now_playing">En cartelera</option>
            <option value="popular">Popular</option>
            <option value="top_rated">Mejor valoradas</option>
            <option value="upcoming">Próximamente</option>
          </select>
        </div>
      </div>
    </div>   
  `,e.appendChild(i),z(),J(),U()}async function A(e=v.NowPlaying){const i=await E(e);N(e);const t=f();t.innerHTML="",Z();const n=L();t.appendChild(n);const o=w(i,p.Grid);n.appendChild(o),U(),X(n)}A();console.log(h(278));
