import { useDispatch } from "react-redux";
import { setTrack } from "../redux/playerSlice";

const MusicCard = ({ track }) => {
  const dispatch = useDispatch();

  return (
    <div
      onClick={() => dispatch(setTrack(track))}
      style={{ cursor: "pointer" }}
    >
      <img
        src={track.album.cover_medium}
        alt={track.title}
        style={{ width: "100%", borderRadius: 8 }}
      />
      <p
        style={{
          fontSize: 12,
          fontWeight: 600,
          marginTop: 8,
          color: "var(--text-primary)",
        }}
      >
        {track.title}
      </p>
      <p style={{ fontSize: 11, color: "var(--text-secondary)" }}>
        {track.artist.name}
      </p>
    </div>
  );
};

export default MusicCard;
