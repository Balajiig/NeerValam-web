"use client";

import { useEffect } from "react";

const moved: Record<string, string> = { "#join": "/membership", "#fund": "/donate" };

/** The forms used to be on the home page. Links already shared as /#join and /#fund still work. */
export default function OldLinks() {
  useEffect(() => {
    const check = () => {
      const to = moved[location.hash];
      if (to) location.replace(to);
    };
    check();
    addEventListener("hashchange", check);
    return () => removeEventListener("hashchange", check);
  }, []);
  return null;
}
