import { ReactElement } from "react";
import ReactDOM from "react-dom";

const Portal = ({ children }: { children: ReactElement }) => {
  if (typeof window === "undefined") {
    return null;
  }

  const portalRoot = document.getElementById("portal-root");
  return portalRoot ? ReactDOM.createPortal(children, portalRoot) : null;
};

export default Portal;
