import { useSearchParams } from "react-router-dom";

/** Screenshot mode: #/admin/<tab>?shot=1 */
export function useShot() {
  const [params] = useSearchParams();
  return params.get("shot") === "1";
}
