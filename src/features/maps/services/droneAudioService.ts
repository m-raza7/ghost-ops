type Environment = "forest" | "desert" | "snow" | "rain";

type SoundName =
  | "engine"
  | "rotor"
  | "wind"
  | "radio"
  | "voice"
  | "beep"
  | "warning";

type SoundConfig = {
  file: string;
  loop: boolean;
  volume: number;
  position: [number, number, number];
};

const SOUND_CONFIG: Record<SoundName, SoundConfig> = {
  engine: {
    file: "/audio/drone/cockpit-ambience.mp3",
    loop: true,
    volume: 0.48,
    position: [0, 0, -1],
  },

  rotor: {
    file: "/audio/drone/drone-engine.mp3",
    loop: true,
    volume: 0.32,
    position: [0, 1, 0],
  },

  // Replace this file with a real wind ambience recording.
  // Do not use a short radio beep as a continuous wind loop.
  wind: {
    file: "/audio/drone/wind-loop.mp3",
    loop: true,
    volume: 0.2,
    position: [0, 0, 2],
  },

  radio: {
    file: "/audio/drone/radio-static.mp3",
    loop: false,
    volume: 0.35,
    position: [-1, 0, -1],
  },

  voice: {
    file: "/audio/drone/radio-voice.mp3",
    loop: false,
    volume: 0.5,
    position: [-1, 0, -1],
  },

  beep: {
    file: "/audio/drone/radio-beep.mp3",
    loop: false,
    volume: 0.35,
    position: [-1, 0, -1],
  },

  // Optional: replace with your own alert recording.
  warning: {
    file: "/audio/drone/warning-alert.mp3",
    loop: false,
    volume: 0.5,
    position: [0, 0, -1],
  },
};

type SoundNode = {
  audio: HTMLAudioElement;
  source: MediaElementAudioSourceNode;
  gain: GainNode;
  panner: PannerNode;
};

const ENVIRONMENT_VOLUME: Record<Environment, number> = {
  forest: 0.22,
  desert: 0.3,
  snow: 0.16,
  rain: 0.38,
};

class DroneAudioService {
  private context: AudioContext | null = null;
  private masterGain: GainNode | null = null;

  private sounds = new Map<SoundName, SoundNode>();

  private initialized = false;
  private muted = false;
  private volume = 0.7;

  private environment: Environment = "forest";

  // ==========================================
  // AUDIO CONTEXT
  // ==========================================

  private getContext(): AudioContext {
    if (this.context && this.context.state !== "closed") {
      return this.context;
    }

    const AudioContextClass =
      window.AudioContext ||
      (
        window as typeof window & {
          webkitAudioContext?: typeof AudioContext;
        }
      ).webkitAudioContext;

    if (!AudioContextClass) {
      throw new Error("Web Audio API is not supported by this browser.");
    }

    this.context = new AudioContextClass();

    this.masterGain = this.context.createGain();

    this.masterGain.gain.value = this.muted ? 0 : this.volume;

    this.masterGain.connect(this.context.destination);

    return this.context;
  }

  // ==========================================
  // INITIALIZE AUDIO
  // ==========================================

  async initialize(): Promise<void> {
    const context = this.getContext();

    if (context.state === "suspended") {
      await context.resume();
    }

    if (this.initialized) return;

    try {
      for (const [key, config] of Object.entries(SOUND_CONFIG)) {
        const name = key as SoundName;

        const audio = new Audio(config.file);

        audio.loop = config.loop;
        audio.preload = "auto";
        audio.crossOrigin = "anonymous";
        audio.volume = 1;

        const source = context.createMediaElementSource(audio);

        const gain = context.createGain();

        const panner = context.createPanner();

        panner.panningModel = "HRTF";
        panner.distanceModel = "inverse";

        panner.refDistance = 1;
        panner.maxDistance = 20;
        panner.rolloffFactor = 1.3;

        const [x, y, z] = config.position;

        panner.positionX.value = x;
        panner.positionY.value = y;
        panner.positionZ.value = z;

        const initialVolume =
          name === "wind"
            ? ENVIRONMENT_VOLUME[this.environment]
            : config.volume;

        gain.gain.value = initialVolume;

        source.connect(gain);
        gain.connect(panner);
        panner.connect(this.masterGain!);

        this.sounds.set(name, {
          audio,
          source,
          gain,
          panner,
        });
      }

      this.initialized = true;

      console.info("[GHOST AUDIO] SPATIAL AUDIO INITIALIZED");
    } catch (error) {
      this.sounds.forEach(({ audio, source }) => {
        audio.pause();
        source.disconnect();
        audio.removeAttribute("src");
        audio.load();
      });

      this.sounds.clear();

      throw error;
    }
  }

  // ==========================================
  // START CONTINUOUS AMBIENCE
  // ==========================================

  async startMissionAmbience(): Promise<void> {
    await this.initialize();

    const loopSounds: SoundName[] = ["engine", "rotor", "wind"];

    const results = await Promise.allSettled(
      loopSounds.map(async (name) => {
        const node = this.sounds.get(name);

        if (!node || !node.audio.paused) return;

        await node.audio.play();

        console.info(`[GHOST AUDIO] ${name.toUpperCase()} ACTIVE`);
      }),
    );

    results.forEach((result, index) => {
      if (result.status === "rejected") {
        console.error(
          `[GHOST AUDIO] ${loopSounds[index]} FAILED:`,
          result.reason,
        );
      }
    });
  }

  // ==========================================
  // PLAY SOUND EFFECT
  // ==========================================

  async playEffect(
    name: "radio" | "voice" | "beep" | "warning",
  ): Promise<void> {
    await this.initialize();

    const node = this.sounds.get(name);

    if (!node) {
      console.warn(`[GHOST AUDIO] ${name} NOT CONFIGURED`);
      return;
    }

    try {
      node.audio.pause();
      node.audio.currentTime = 0;
      await node.audio.play();

      console.info(`[GHOST AUDIO] ${name.toUpperCase()} PLAYING`);
    } catch (error) {
      console.error(
        `[GHOST AUDIO] ${name.toUpperCase()} PLAYBACK FAILED:`,
        error,
      );
    }
  }

  // ==========================================
  // MASTER VOLUME
  // ==========================================

  setVolume(value: number): void {
    this.volume = Math.max(0, Math.min(1, value));

    if (!this.masterGain || !this.context) return;

    this.masterGain.gain.setTargetAtTime(
      this.muted ? 0 : this.volume,
      this.context.currentTime,
      0.08,
    );
  }

  // ==========================================
  // MUTE
  // ==========================================

  setMuted(muted: boolean): void {
    this.muted = muted;

    if (!this.masterGain || !this.context) return;

    this.masterGain.gain.setTargetAtTime(
      muted ? 0 : this.volume,
      this.context.currentTime,
      0.08,
    );
  }

  // ==========================================
  // SPATIAL POSITION
  // ==========================================

  setPosition(name: SoundName, x: number, y: number, z: number): void {
    const node = this.sounds.get(name);

    if (!node || !this.context) return;

    const now = this.context.currentTime;

    node.panner.positionX.setTargetAtTime(x, now, 0.1);
    node.panner.positionY.setTargetAtTime(y, now, 0.1);
    node.panner.positionZ.setTargetAtTime(z, now, 0.1);
  }

  // ==========================================
  // ENVIRONMENT
  // ==========================================

  setEnvironment(environment: Environment): void {
    this.environment = environment;

    const wind = this.sounds.get("wind");

    if (!wind || !this.context) return;

    wind.gain.gain.setTargetAtTime(
      ENVIRONMENT_VOLUME[environment],
      this.context.currentTime,
      0.5,
    );

    console.info(`[GHOST AUDIO] ENVIRONMENT: ${environment.toUpperCase()}`);
  }

  // ==========================================
  // STOP CONTINUOUS AMBIENCE
  // ==========================================

  stopMissionAmbience(): void {
    const loopSounds: SoundName[] = ["engine", "rotor", "wind"];

    loopSounds.forEach((name) => {
      const node = this.sounds.get(name);

      if (!node) return;

      node.audio.pause();
      node.audio.currentTime = 0;
    });

    console.info("[GHOST AUDIO] AMBIENCE STOPPED");
  }

  // ==========================================
  // STOP ALL SOUNDS
  // ==========================================

  stopAll(): void {
    this.sounds.forEach(({ audio }) => {
      audio.pause();

      try {
        audio.currentTime = 0;
      } catch {
        // Ignore media elements that have not loaded metadata.
      }
    });

    console.info("[GHOST AUDIO] ALL AUDIO STOPPED");
  }

  // ==========================================
  // CLEANUP
  // ==========================================

  shutdown(): void {
    this.stopAll();

    this.sounds.forEach(({ source, audio }) => {
      source.disconnect();

      audio.removeAttribute("src");
      audio.load();
    });

    this.sounds.clear();

    this.initialized = false;

    if (this.context && this.context.state !== "closed") {
      void this.context.close();
    }

    this.context = null;
    this.masterGain = null;

    console.info("[GHOST AUDIO] AUDIO SYSTEM SHUTDOWN");
  }
}

export const droneAudio = new DroneAudioService();
