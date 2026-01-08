import CommonAuthHeader from "../auth/CommonAuthHeader";
import LoginStepTwo from "../auth/LoginStepTwo";

function OptionsLoginStepTwo() {
  return (
    <CommonAuthHeader isBackButton={true}>
      <LoginStepTwo />
    </CommonAuthHeader>
  );
}

export default OptionsLoginStepTwo;
