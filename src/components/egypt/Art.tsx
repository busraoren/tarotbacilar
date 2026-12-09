import type { SVGProps } from "react";

type ArtProps = Omit<SVGProps<SVGSVGElement>, "dangerouslySetInnerHTML" | "children"> & {
  /** artwork.ts içindeki sabit (statik) SVG parçası */
  html: string;
};

/** Sabit SVG parçalarını bir <svg> içine basar. Girdi her zaman artwork.ts'den gelir. */
export default function Art({ html, ...props }: ArtProps) {
  return <svg {...props} dangerouslySetInnerHTML={{ __html: html }} />;
}
