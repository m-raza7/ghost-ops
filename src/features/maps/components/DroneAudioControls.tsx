import {
  Activity,
  Headphones,
  Radio,
  Volume2,
  VolumeX,
  Waves,
  Wind,
  Zap,
} from "lucide-react";

interface Props {
  active: boolean;
  muted: boolean;
  volume: number;
  onToggleMute: () => void;
  onVolumeChange: (value: number) => void;
  onRadio: () => void;
  onBeep: () => void;
  onWarning: () => void;
}

export default function DroneAudioControls({
  active,
  muted,
  volume,
  onToggleMute,
  onVolumeChange,
  onRadio,
  onBeep,
  onWarning,
}: Props) {
  return (
    <section className="drone-audio-panel">
      <header className="drone-audio-header">
        <div className="drone-audio-title">
          <Headphones size={17} />
          <div>
            <strong>SPATIAL AUDIO</strong>
            <span>ACOUSTIC ENVIRONMENT SYSTEM</span>
          </div>
        </div>

        <span className={`audio-status ${active ? "online" : ""}`}>
          <i />
          {active ? "ACTIVE" : "STANDBY"}
        </span>
      </header>

      <div className="audio-spatial-status">
        <div className="spatial-icon">
          <Waves size={25} />
        </div>
        <div>
          <strong>3D AUDIO FIELD</strong>
          <p>HRTF · POSITIONAL SOUND · STEREO</p>
        </div>
      </div>

      <div className="audio-volume">
        <div className="audio-row">
          <span>MASTER VOLUME</span>
          <strong>{volume}%</strong>
        </div>

        <div className="audio-slider-row">
          <button onClick={onToggleMute} aria-label="Toggle mute">
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>

          <input
            type="range"
            min="0"
            max="100"
            value={volume}
            onChange={(event) => onVolumeChange(Number(event.target.value))}
          />
        </div>
      </div>

      <div className="audio-channels">
        <div className="audio-row">
          <span>ACTIVE CHANNELS</span>
          <span className="channel-count">
            {active ? "03 / 03" : "00 / 03"}
          </span>
        </div>

        {[
          { name: "ENGINE AMBIENCE", icon: Activity },
          { name: "ROTOR ENVIRONMENT", icon: Zap },
          { name: "WIND ENVIRONMENT", icon: Wind },
        ].map(({ name, icon: Icon }) => (
          <div className="audio-channel" key={name}>
            <Icon size={14} />
            <span>{name}</span>
            <i className={active ? "channel-live" : ""} />
          </div>
        ))}
      </div>

      <div className="audio-actions">
        <button onClick={onRadio}>
          <Radio size={15} />
          RADIO TEST
        </button>
        <button onClick={onBeep}>
          <Activity size={15} />
          COMMS BEEP
        </button>
        <button onClick={onWarning}>
          <Zap size={15} />
          ALERT TEST
        </button>
      </div>

      <p className="audio-footnote">
        <span /> HEADPHONES RECOMMENDED · SIMULATED AUDIO
      </p>
    </section>
  );
}
