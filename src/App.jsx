import "./App.css";
import Footer from "./components/Footer";
import Header from "./components/Header";
import Jobs from "./components/Jobs";

function App() {
  return (
    <>
      <Header name="The Job Board" />
      <Jobs />
      <Footer />
    </>
  );
}

export default App;
