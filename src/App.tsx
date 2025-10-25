import { Header } from "./components/layout/header";
import { Footer } from "./components/layout/footer";
import { WatchList } from "./features/WatchList";
import { WatchListProvider } from "./context/watch-list.hook";

import { Nav } from "./components/layout/nav";

import "./App.css";

export const App = () => {
  return (
    <WatchListProvider>
      <Header />
      <Nav />
      <WatchList />
      <Footer />
    </WatchListProvider>
  );
};
