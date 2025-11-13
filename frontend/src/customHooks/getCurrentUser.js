import { useEffect } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

export default function useCurrentUser() {
  const dispatch = useDispatch();

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const { data } = await axios.get("/api/user/getCurrentUser", {
          withCredentials: true,
        });
        if (!cancelled) dispatch(setUserData(data));
      } catch (err) {
        // 400/401 when not logged in is expected — don't spam console
        if (!cancelled) dispatch(setUserData(null));
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [dispatch]);
}
