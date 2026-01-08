import { HashRouter as Router } from "react-router-dom";
import OptionsHeader from "../components/Header";
import OptionsRouter from "../components/options";

function OptionsMain() {
  return (
    <Router>
      <OptionsHeader />
      <OptionsRouter />
    </Router>
  );
}

export default OptionsMain;
