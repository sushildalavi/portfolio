import { lazy, Suspense, useEffect, useState } from "react";
import MainContainer from "./components/MainContainer";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character/Scene"));

/** Lets the text paint before the 3D code and model start downloading. */
const DeferredCharacter = () => {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    let timer = 0;
    const frame = requestAnimationFrame(() => {
      timer = window.setTimeout(() => setReady(true));
    });
    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(timer);
    };
  }, []);

  return ready ? (
    <Suspense>
      <CharacterModel />
    </Suspense>
  ) : null;
};

const App = () => {
  return (
    <main className="main-body">
      <MainContainer>
        <DeferredCharacter />
      </MainContainer>
    </main>
  );
};

export default App;
