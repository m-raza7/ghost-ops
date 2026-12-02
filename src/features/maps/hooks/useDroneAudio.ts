import { useCallback, useEffect, useState } from "react";
import { droneAudio } from "../services/droneAudioService";

export function useDroneAudio() {
  const [active, setActive] = useState(false);
  const [muted, setMuted] = useState(false);
  const [volume, setVolumeState] = useState(70);

  // ==========================================
  // START CONTINUOUS SPATIAL AUDIO
  // ==========================================

  const start = useCallback(async () => {
    try {
      await droneAudio.startMissionAmbience();
      setActive(true);
    } catch (error) {
      console.error("[GHOST AUDIO] INITIALIZATION FAILED:", error);

      setActive(false);
    }
  }, []);

  // ==========================================
  // STOP ALL AUDIO
  // ==========================================

  const stop = useCallback(() => {
    droneAudio.stopAll();
    setActive(false);
  }, []);

  // ==========================================
  // MUTE / UNMUTE
  // ==========================================

  const toggleMute = useCallback(() => {
    setMuted((previous) => {
      const next = !previous;

      droneAudio.setMuted(next);

      return next;
    });
  }, []);

  // ==========================================
  // MASTER VOLUME
  // ==========================================

  const changeVolume = useCallback((value: number) => {
    const safeValue = Math.max(0, Math.min(100, value));

    setVolumeState(safeValue);
    droneAudio.setVolume(safeValue / 100);
  }, []);

  // ==========================================
  // RADIO COMMUNICATION
  // ==========================================

  const playRadio = useCallback(() => {
    void droneAudio.playEffect("radio");
  }, []);

  // ==========================================
  // COMMUNICATION BEEP
  // ==========================================

  const playBeep = useCallback(() => {
    void droneAudio.playEffect("beep");
  }, []);

  // ==========================================
  // WARNING ALERT
  // ==========================================

  const playWarning = useCallback(() => {
    void droneAudio.playEffect("warning");
  }, []);

  // ==========================================
  // FULLSCREEN EXIT DETECTION
  // ==========================================

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        stop();
        console.info("[GHOST AUDIO] FULLSCREEN EXITED");
      }
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);

    return () => {
      document.removeEventListener("fullscreenchange", handleFullscreenChange);
    };
  }, [stop]);

  // ==========================================
  // COMPONENT CLEANUP
  // ==========================================

  useEffect(() => {
    return () => {
      droneAudio.shutdown();
    };
  }, []);

  // ==========================================
  // RETURN AUDIO CONTROLS
  // ==========================================

  return {
    active,
    muted,
    volume,

    start,
    stop,

    toggleMute,
    changeVolume,

    playRadio,
    playBeep,
    playWarning,
  };
}
