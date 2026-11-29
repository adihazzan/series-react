import SeriesCard from "./SeriesCard.jsx";

function SeriesList({ series }) {
  return (
    <section className="series-list">
      {season.episodes.map((episode) => (
                <EpisodeItem
                  key={episode.id}
                  title={episode.title}
                  rating={episode.rating}
                  duration={episode.duration}
                />
              ))}
    </section>
  );
}

export default SeriesList;