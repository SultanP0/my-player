import { useEffect, useState } from "react";

function App() {
  const [players, setPlayers] = useState([]);
  const [name, setName] = useState("");
  const [rating, setRating] = useState("");

  useEffect(() => {
    fetch("http://127.0.0.1:5000/players")
      .then((res) => res.json())
      .then((data) => setPlayers(data));
  }, []);

  const handleAdd = () => {
    fetch("http://127.0.0.1:5000/players", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: name, rating: Number(rating) }),
    })
      .then((res) => res.json())
      .then((newPlayer) => setPlayers([...players, newPlayer]));
    setName("");
    setRating("");
  };

  const handleDelete = (id) => {
    fetch(`http://127.0.0.1:5000/players/${id}`, {
      method: "DELETE",
    }).then(() => setPlayers(players.filter((player) => player.id !== id)));
  };

  const handleEdit = (player) => {
    const newRating = prompt("New rating for " + player.name);
    if (!newRating) return;

    const updated = { id: player.id, name: player.name, rating: Number(newRating) };

    fetch(`http://127.0.0.1:5000/players/${player.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updated),
    }).then(() =>
      setPlayers(players.map((p) => (p.id === player.id ? updated : p)))
    );
  };

  return (
    <div className="page">
      <h1>My Players</h1>

      <div className="add-row">
        <input
          className="name-input"
          placeholder="Player name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          className="rating-input"
          type="number"
          placeholder="Rating"
          value={rating}
          onChange={(e) => setRating(e.target.value)}
        />
        <button className="add-button" onClick={handleAdd} disabled={!name || !rating}>
          Add Player
        </button>
      </div>

      {players.length === 0 && <p className="empty">No players yet. Add your first one above.</p>}

      <ul>
        {players.map((player) => (
          <li key={player.id}>
            <span className="rating">{player.rating}</span>
            <div className="info">
              <span className="name">{player.name}</span>
              <div className="bar">
                <div className="bar-fill" style={{ width: `${player.rating}%` }}></div>
              </div>
            </div>
            <div className="actions">
              <button onClick={() => handleEdit(player)}>Edit</button>
              <button className="delete" onClick={() => handleDelete(player.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;