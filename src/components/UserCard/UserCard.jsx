import "./UserCard.css";

function UserCard({ user, onDelete }) {
  return (
    <div className="card">
      <img
        src={`https://i.pravatar.cc/150?u=${user.id}`}
        alt={user.name}
        className="card-avatar"
      />
      <div className="card-info">
        <h2 className="card-name">{user.name}</h2>
        <p className="card-detail">✉️ {user.email}</p>
        <p className="card-detail">📍 {user.address?.city}</p>
        <p className="card-detail">📞 {user.phone}</p>
      </div>
      <button
        className="card-delete"
        onClick={() => onDelete(user.id)}
        aria-label="Supprimer"
      >
        Supprimer
      </button>
    </div>
  );
}

export default UserCard;
