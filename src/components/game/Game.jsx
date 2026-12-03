import React, { useEffect, useRef } from "react";
import { createAudio } from "../../game/systems/audio";
import { createCampusScene } from "../../game/scenes/CampusScene";
import { createGame } from "../../game/config/createGame";
import TouchControls from "./TouchControls";
export default function Game({ level, onFinish, volume, music, character }) {
  const host = useRef(null),
    game = useRef(null),
    controls = useRef({}),
    audio = useRef({ volume, music, character });
  audio.current = { volume, music };
  const finish = useRef(onFinish);
  finish.current = onFinish;
  useEffect(() => {
    const sound = createAudio(audio);
    const scene = createCampusScene(
      level,
      controls,
      finish,
      sound.tone,
      character
    );
    game.current = createGame(host.current, scene);
    return () => {
      game.current.destroy(true);
      sound.dispose();
    };
  }, [level, character]);
  return (
    <>
      <div className="canvas" ref={host} />
      <TouchControls controls={controls} />
    </>
  );
}
