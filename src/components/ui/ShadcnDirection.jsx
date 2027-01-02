import * as React from "react";

const DirectionContext = React.createContext("ltr");

export function DirectionProvider({ dir, direction, children }) {
  const value = direction ?? dir ?? "ltr";
  return (
    <DirectionContext.Provider value={value}>
      <div data-slot="direction-provider" dir={value} className="contents">
        {children}
      </div>
    </DirectionContext.Provider>
  );
}

export function useDirection(localDir) {
  const globalDir = React.useContext(DirectionContext);
  return localDir || globalDir || "ltr";
}

export default DirectionProvider;
