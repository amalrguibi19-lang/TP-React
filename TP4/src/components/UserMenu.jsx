
import { useAuth } from "../context/AuthContext";

function UserMenu() {

  const { user, login, logout } = useAuth();

  if (user === null) {
    return (
      <button onClick={() => login("Amal")}>
        Se connecter
      </button>
    );
  }

  return (
    <div>
      <span>Bonjour {user.nom}</span>

      <button onClick={logout}>
        Déconnexion
      </button>

      {user.role === "admin" && (
        <a href="#admin">Administration</a>
      )}
    </div>
  );
}

export default UserMenu;
