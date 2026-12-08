import { FileQuestion } from "lucide-react";
import { PageHead, Action } from "@/components/layout/Editorial";
export default function NotFound() {
  return (
    <>
      <PageHead icon={FileQuestion} label="404" title="Page not found.">
        This page may have moved. You can find our current developments in the
        project directory.
      </PageHead>
      <div className="wrap not-found">
        <Action href="/projects">Explore projects</Action>{" "}
        <Action href="/">Return home</Action>
      </div>
    </>
  );
}
