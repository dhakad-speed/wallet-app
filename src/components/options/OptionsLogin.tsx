import React from "react";
import Login from "../auth/Login";
import CommonAuthHeader from "../auth/CommonAuthHeader";

function OptionsLogin() {
  return (
    <>
      <CommonAuthHeader isBackButton={true}>
        <Login />
      </CommonAuthHeader>
    </>
  );
}

export default OptionsLogin;
