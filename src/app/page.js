import HeroBanner from "@/components/HeroBanner/HeroBanner";
import CategoryGrid from "@/components/CategoryGrid/CategoryGrid";
import EventList from "@/components/EventList/EventList";

export default function Home() {
  return (
    <main>
      <HeroBanner />
      <CategoryGrid />
      <EventList />
    </main>
  );
}
