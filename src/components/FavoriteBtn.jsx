import {addFavorite, removeFavorite} from "../firebase/db.js";
import {getCurrentUser} from "../firebase/auth.js";
import styles from './FavoriteBtn.module.css';
import FavoriteIcon from '@mui/icons-material/Favorite';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const FavoriteBtn = ({isFavorite, id})=>{

    async function handleFavoriteClickACB(event) {
        event.preventDefault();
        console.log(`FavoriteBtn: ${isFavorite} ${id}`);

        if (isFavorite) {
            await removeFavorite(getCurrentUser().userId, id)
        } else {
            await addFavorite(getCurrentUser().userId, id)
        }
    }

    return (
        <button className={styles.heartBtn} onClick={handleFavoriteClickACB}>
            {isFavorite ? (
                <FavoriteIcon className={styles.heartFilled}/>
            ) : (
                <FavoriteBorderIcon className={styles.heartOutlined}/>
            )}
        </button>
    );
};

export default FavoriteBtn;