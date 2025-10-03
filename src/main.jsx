import { createRoot } from "react-dom/client";
import "./app.css";
import FormHandling from "./topics/forms/Form-handling";
import "bootstrap/dist/css/bootstrap.min.css";
import { Toaster } from "react-hot-toast";

createRoot(document.getElementById("root")).render(
  <>
    <FormHandling />
    <Toaster />
  </>
);
