import { Search } from "../ui/Search";

export const Header = () => {
  return (
    <header className="flex justify-between flex-wrap gap-4">
      <h1>TrackFlix</h1>
      <Search />
    </header>
  );
};
