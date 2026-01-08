import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/main.scss";
import OptionsLayout from "./container/OptionsLayout.tsx";
import { Provider } from "react-redux";
import { store } from "./redux/store.ts";
createRoot(document.getElementById("options")!).render(
  <StrictMode>
    <Provider store={store}>
      <OptionsLayout />
    </Provider>
  </StrictMode>
);
