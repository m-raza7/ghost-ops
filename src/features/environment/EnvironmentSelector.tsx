import { ChevronLeft, ChevronRight, ImagePlus, Snowflake } from "lucide-react";
import { environments } from "../../config/environments";
import { useEnvironmentStore } from "../../store/environmentStore";
import { Panel } from "../../components/common/Panel";

export function EnvironmentSelector() {
  const active = useEnvironmentStore((s) => s.activeEnvironment);
  const setEnvironment = useEnvironmentStore((s) => s.setEnvironment);
  const currentIndex = Math.max(0, environments.findIndex((item) => item.id === active));
  const current = environments[currentIndex];
  const move = (direction: number) => {
    const next = (currentIndex + direction + environments.length) % environments.length;
    setEnvironment(environments[next].id);
  };

  return <Panel title="ENVIRONMENT" icon={<ImagePlus size={17}/>} >
    <div className="environment-preview">
      <button className="icon-button" onClick={() => move(-1)} aria-label="Previous environment"><ChevronLeft/></button>
      <button className="environment-image" onClick={() => move(1)} aria-label="Next environment" style={{backgroundImage:`url("${current.background}")`}}/>
      <button className="icon-button" onClick={() => move(1)} aria-label="Next environment"><ChevronRight/></button>
    </div>
    <div className="environment-name">{current.name}</div>
    <div className="environment-description">{current.description}</div>
    <div className="environment-options">{environments.map((item) => <button key={item.id} onClick={() => setEnvironment(item.id)} className={item.id === active ? "selected" : ""} title={item.name}><span style={{backgroundImage:`url("${item.background}")`}}/></button>)}</div>
    <div className="environment-effect"><Snowflake size={14}/>{current.effect.toUpperCase()} EFFECT</div>
  </Panel>;
}