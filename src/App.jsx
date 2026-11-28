import { lazy, Suspense } from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import ScrollToTop from "./scrolltotop";
import RouteSeo from "./RouteSeo";

/* Baaki pages tabhi load hote hain jab visitor unpar jaye —
   isse pehli (home) page ka load fast rehta hai. */
const CourseView = lazy(() => import("./CourseView"));
const OnlineCourses = lazy(() => import("./OnlineCourses"));
const Developer = lazy(() => import("./Developer"));
const Enroll = lazy(() => import("./Enroll"));

function App() {
  return(
   <BrowserRouter>
   <ScrollToTop />
   <RouteSeo />
   <Suspense fallback={null}>
   <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/enquire-form" element={<Enroll />} />
    <Route path="/course/:slug" element={<CourseView />} />
    <Route path="/online-courses" element={<OnlineCourses />} />
     <Route path="/developer" element={<Developer />} />
   </Routes>
   </Suspense>
   </BrowserRouter>
  )
}
export default App
