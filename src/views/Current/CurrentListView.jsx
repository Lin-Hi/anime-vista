import ListCard from "./components/ListCard";
import styles from "./CurrentView.module.css";
export default function CurrentListView({seasonAnime}) {
    const updatedText = (anime) => {
        if (anime.nextAiringEpisode) {
            return `Update to ${anime.nextAiringEpisode.episode} episode`;
        } else {
            return `${anime.episodes} episodes in total`;
        }
    }
        function animeRenderCB(anime, index){
            return(
                <ListCard
                    key={anime.id || index}
                    image={anime.coverImage.large}
                    title={anime.title.romaji}
                    rating={anime.averageScore || 5}
                    description={anime.description || ""}
                    tags={anime.genres || []}
                    updatedText={updatedText(anime)}
                    id={anime.id}
                />
            );
        }
    return (
        <div className={styles.listView}>
            {seasonAnime.map(animeRenderCB)}
        </div>
    );
}