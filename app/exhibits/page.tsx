import Gallery from "@/components/Gallery";
import { getExhibits } from "@/lib/data";

export default function ExhibitsPage() {
  return (
    <>
      <h1>Exhibits</h1>
      <Gallery exhibits={getExhibits()} />
    </>
  );
}
