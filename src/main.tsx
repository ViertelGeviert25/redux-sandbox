import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { Provider } from "react-redux";
import store from "./store.ts";
import { Counter } from "./features/counter/Counter.tsx";
import Sandbox from "./Sandbox.tsx";

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        <Provider store={store}>
            {/* <Counter /> */}
            <Sandbox />
        </Provider>
    </StrictMode>,
);
