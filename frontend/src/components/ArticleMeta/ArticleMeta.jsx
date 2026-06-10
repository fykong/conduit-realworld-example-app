import { Link } from "react-router-dom";
import dateFormatter, { formatRelativeTime } from "../../helpers/dateFormatter";
import Avatar from "../Avatar";

function ArticleMeta({ author, children, createdAt, updatedAt }) {
  const { bio, followersCount, following, image, username } = author || {};
  const showEditTime = updatedAt && createdAt && new Date(updatedAt).getTime() !== new Date(createdAt).getTime();
  const editRelativeTime = showEditTime ? formatRelativeTime(updatedAt) : null;

  return (
    <div className="article-meta">
      <Link
        state={{ bio, followersCount, following, image }}
        to={`/profile/${username}`}
      >
        <Avatar alt={username} src={image} />
      </Link>
      <div className="info">
        <Link
          className="author"
          state={{ bio, followersCount, following, image }}
          to={`/profile/${username}`}
        >
          {username}
        </Link>
        <span className="date">{dateFormatter(createdAt)}</span>
        {editRelativeTime && <span className="edit-date"> · 最后编辑于 {editRelativeTime}</span>}
      </div>
      {children}
    </div>
  );
}

export default ArticleMeta;
