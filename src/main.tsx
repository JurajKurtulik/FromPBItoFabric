import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import Presentation from "./presentation/Presentation";
import PresenterView from "./presentation/PresenterView";
import "./styles.css";

const view = new URLSearchParams(location.search).get("view");
createRoot(document.getElementById("root")!).render(<StrictMode>{view === "presenter" ? <PresenterView /> : <Presentation />}</StrictMode>);
