import { Route, Routes } from "react-router-dom";
import OptionsGetStarted from "./OptionsGetStarted";
import OptionsLogin from "./OptionsLogin";
import OptionsLoginStepTwo from "./OptionsLoginStepTwo";

function OptionsRouter() {
  return (
    <>
      <Routes>
        <Route index element={<OptionsGetStarted />} />
        <Route path="/login" element={<OptionsLogin />} />
        <Route path="/login-step-two" element={<OptionsLoginStepTwo />} />
      </Routes>
    </>
  );
}

export default OptionsRouter;
