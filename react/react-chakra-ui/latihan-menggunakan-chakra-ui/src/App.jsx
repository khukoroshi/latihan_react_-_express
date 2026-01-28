import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import "./App.css";
import Header from "./component/Header";
import { Box } from "@chakra-ui/react";

function App() {
  // const [count, setCount] = useState(0);

  return (
    <>
      <Router>
        <Header />
        {/* <Navbar /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/blog" element={<BlogList />} />
          <Route path="/tentang" element={<About />} />
          <Route path="/kontak" element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
}

// Komponen sederhana untuk testing
const Home = () => <Box p={10}>Selamat Datang di Beranda!</Box>;
const BlogList = () => <Box p={10}>Daftar Artikel Menarik.</Box>;
const About = () => <Box p={10}>Halaman Tentang Saya.</Box>;
const Contact = () => <Box p={10}>Hubungi Saya di Sini.</Box>;

export default App;
