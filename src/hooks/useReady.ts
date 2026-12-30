import { useEffect, useState } from "react";

/**
 * False on the server and in the first render, true once React is running.
 * Parts use it to add what needs a script, such as a Show button, so a page
 * with no scripts never shows a control that does nothing.
 */
export function useReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);
  return ready;
}
