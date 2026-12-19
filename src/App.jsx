// import Home from "./pages/Home.jsx";

// export default function App() {
//   return <Home />;
// }

import Home from "./pages/Home.jsx";
import OpenLetter from "./pages/OpenLetter.jsx";
import { useHashRoute } from "./lib/useHashRoute.js";

export default function App() {
  const { route, params } = useHashRoute();

  if (route === "open") {
    return <OpenLetter encoded={params.data} />;
  }
  return <Home />;
}
