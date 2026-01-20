import Child from "./components/Child";
import { CountProvider } from "./context/CountContext";
import { ThemeProvider } from "./context/ThemeContext";
import Layout from "./Layout/Layout";
const App = () => {
  return (
    <ThemeProvider>
      <CountProvider>
        <Layout>
          <Child />
        </Layout>
      </CountProvider>
    </ThemeProvider>
  );
};

export default App;
