import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import OurStory from "./pages/OurStory";
import Navbar from "./components/Navbar";
import Stories from "./pages/Stories";
import GetStartedTopics from "./pages/GetStartedTopics";
import GetStartedSurvey from "./pages/GetStartedSurvey";
import HomeLanding from "./pages/HomeLanding";


export default function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/our-story" element={<OurStory />} />
        <Route path="/stories" element={<Stories />} />
        <Route path="/get-started/topics" element={<GetStartedTopics />} />
        <Route path="/get-started/survey" element={<GetStartedSurvey />} />
        {/* <Route path="/get-started/survey" element={<SurveyPage />} /> */}
        <Route path="/home" element={<HomeLanding />} />
      </Routes>
    </BrowserRouter>
  );
}
