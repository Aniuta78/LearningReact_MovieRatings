import { useEffect } from "react";

export function useKey(key, action) {
  useEffect(
    function () {
      function callback(e) {
        if (e.code.toLowerCase() === key.toLowerCase()) {
          action();
        }
      }
      document.addEventListener("keydown", callback);

      return function () {
        document.removeEventListener("keydown", callback);
      };
    },
    [action, key],
  );
}

// {

//   //   if (document.activeElement === inputEl.current) return;

//   //   if (e.code === "Enter") {
//   //     inputEl.current.focus();
//   //     setQuery("");
//   //   }
// }

//     return () => document.addEventListener("keydown", callback);
//   }, []);
