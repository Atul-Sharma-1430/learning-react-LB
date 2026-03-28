import React from "react";
import { useParams } from "react-router-dom";

const ParamComp = () => {
  // useParams is a React Router hook used to access dynamic route parameters.
  // It returns an object of key-value pairs from the URL.
  // We destructure 'id' to directly use it in the component.
  // Example: /user/123 → { id: "123" }
  const { studId } = useParams();

  return <div>Params : {studId}</div>;
};

export default ParamComp;
