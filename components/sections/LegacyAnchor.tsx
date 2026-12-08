"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export default function LegacyAnchor({ slugs }: { slugs: string[] }) {
  const router = useRouter();
  useEffect(() => {
    function follow() {
      const slug = window.location.hash.slice(1);
      if (slugs.includes(slug) && !document.getElementById(slug))
        router.replace(`/properties/${slug}`);
    }
    follow();
    window.addEventListener("hashchange", follow);
    return () => window.removeEventListener("hashchange", follow);
  }, [slugs, router]);
  return null;
}
