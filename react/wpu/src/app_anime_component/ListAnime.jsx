export default function ListAnime({animes, onSelectedAnime}) {
  return(
    <ul className="list list-anime">
      {animes?.map((anime) => (
        <Anime key={anime.mal_id} anime={anime} onSelectedAnime={onSelectedAnime}/>
      ))}
    </ul>
  );
}

function Anime({anime , onSelectedAnime}) {
  return(
    <li onClick={() => onSelectedAnime(anime.mal_id)}>
      <img src={anime.images.jpg.image_url} alt={`${anime.title} cover`} />
      <h3>{anime.title}</h3>
      <div>
        <p>
          <span>{anime.year}</span>
        </p>
      </div>
    </li>
  );
}