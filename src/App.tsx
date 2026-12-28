import { Route, Routes } from "react-router-dom";
import { HomePage } from "./pages/HomePage";
import { ProjectsPage } from "./pages/ProjectsPage";
import { BlogPage } from "./pages/BlogPage";

const App = () => (
  <>
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/portfolio" element={<ProjectsPage />} />
      <Route path="/blog" element={<BlogPage />} />
    </Routes>
  </>
);

export default App;
