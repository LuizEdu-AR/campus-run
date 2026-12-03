import React from "react";
import Auth from "../pages/Auth";
import Home from "../pages/Home";
import Gameplay from "../pages/Gameplay";
import LevelSelection from "../pages/LevelSelection";
import Result from "../pages/Result";
import Story from "../pages/Story";
import About from "../pages/About";
import Help from "../pages/Help";
import Settings from "../pages/Settings";
import Profile from "../pages/Profile";
import Leaderboard from "../pages/Leaderboard";
import Characters from "../pages/Characters";

const pages = {
  characters: Characters,
  auth: Auth,
  home: Home,
  game: Gameplay,
  levels: LevelSelection,
  result: Result,
  story: Story,
  about: About,
  help: Help,
  settings: Settings,
  profile: Profile,
  ranking: Leaderboard
};
export default function AppRoutes(props) {
  const Page = pages[props.page] || Home;
  return <Page {...props} />;
}
