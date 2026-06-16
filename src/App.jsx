import { useState, useEffect } from "react";
import Header from "./components/Header/Header";
import UserCard from "./components/UserCard/UserCard";
import UserForm from "./components/UserForm/UserForm";
import SearchBar from "./components/SearchBar/SearchBar";
import Counter from "./components/Counter/Counter";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Charger les utilisateurs depuis l'API au montage
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => {
        if (!res.ok) throw new Error("Erreur réseau");
        return res.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Ajouter un utilisateur manuellement
  const addUser = (name) => {
    const newUser = {
      id: Date.now(),
      name,
      email: `${name.toLowerCase().replace(/\s/g, "")}@email.com`,
      address: { city: "N'Djamena" },
      phone: "00000000",
    };
    setUsers([newUser, ...users]);
  };

  // Supprimer un utilisateur par id
  const deleteUser = (id) => {
    setUsers(users.filter((user) => user.id !== id));
  };

  // Filtrer les utilisateurs selon la recherche
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <Header />

      <main className="main-content">

        <Counter />

        <SearchBar search={search} onSearch={setSearch} />

        <UserForm onAdd={addUser} />

        {loading && <p className="status-msg">⏳ Chargement...</p>}
        {error && <p className="status-msg error">❌ {error}</p>}

        <div className="users-grid">
          {filteredUsers.map((user) => (
            <UserCard
              key={user.id}
              user={user}
              onDelete={deleteUser}
            />
          ))}
        </div>

        {!loading && filteredUsers.length === 0 && (
          <p className="status-msg">Aucun utilisateur trouvé.</p>
        )}

      </main>
    </div>
  );
}

export default App;
