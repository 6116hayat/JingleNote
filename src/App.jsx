// import Home from "./pages/Home.jsx";

// export default function App() {
//   return <Home />;
// }

import { useEffect, useState } from "react";
import Home from "./pages/Home.jsx";
import OpenLetter from "./pages/OpenLetter.jsx";
import { useHashRoute } from "./lib/useHashRoute.js";
import { countWebsiteVisit } from "./lib/counterApi.js";

export default function App() {
  const { route, params } = useHashRoute();
  const [visitCounter, setVisitCounter] = useState({ status: "loading", value: null });

  useEffect(() => {
    let active = true;
    countWebsiteVisit()
      .then((value) => {
        if (active) setVisitCounter({ status: "ready", value });
      })
      .catch((error) => {
        console.warn("Cards Delivered could not be loaded from CounterAPI", error);
        if (active) setVisitCounter({ status: "error", value: null });
      });

    return () => {
      active = false;
    };
  }, []);

  if (route === "open") {
    return <OpenLetter encoded={params.data} />;
  }
  return <Home visitCounter={visitCounter} />;
}
