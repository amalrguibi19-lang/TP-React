
import Layout from "./components/Layout";
import { AuthProvider } from "./context/AuthContext";
import { CurrencyProvider } from "./context/CurrencyContext";

function App() {

  return (
    <AuthProvider>
      <CurrencyProvider>
        <Layout />
      </CurrencyProvider>
    </AuthProvider>
  );
}

export default App;
