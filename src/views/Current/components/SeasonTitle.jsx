import { getCurrentSeason } from "../../../models/current/timelineSlice";
import '../../../CurrentView.module.css';

export default function SeasonTitle(){
    return (
        <div className= "season-title">
            {getCurrentSeason()}
        </div>
    )
}