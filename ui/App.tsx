import { useEffect, useState } from "react";
import { AiChat02Icon, Key01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { Button } from "@/components/ui/button-clean";
import { useStudio, type Setup } from "./studio";
import { ApiKeys } from "./parts/ApiKeys";
import { Composer } from "./parts/Composer";
import { ConnectAi } from "./parts/ConnectAi";
import { Notice } from "./parts/Notice";
import { Presets } from "./parts/Presets";
import { SavePreset } from "./parts/SavePreset";
import { Takes } from "./parts/Takes";
import { VoiceSettings } from "./parts/VoiceSettings";

export function App() {
  const studio = useStudio();
  const [keysOpen, setKeysOpen] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [toSave, setToSave] = useState<Setup | null>(null);

  useEffect(() => {
    // Mỗi lúc chỉ phát một bản
    const pauseOthers = (event: Event) => document.querySelectorAll("audio").forEach((a) => a !== event.target && a.pause());
    document.addEventListener("play", pauseOthers, true);
    return () => document.removeEventListener("play", pauseOthers, true);
  }, []);

  const { state } = studio;
  return (
    <main className="app">
      <header className="top">
        <h1>TTS Studio</h1>
        {state && (
          <div className="row">
            <Button variant="secondary" size="sm" icon={<HugeiconsIcon icon={Key01Icon} size={15} />} onClick={() => setKeysOpen(true)}>
              API key
            </Button>
            <Button variant="secondary" size="sm" icon={<HugeiconsIcon icon={AiChat02Icon} size={15} />} onClick={() => setAiOpen(true)}>
              Kết nối AI
            </Button>
          </div>
        )}
      </header>
      <Notice text={studio.problem} />
      {state && (
        <>
          <div className="layout">
            <Composer studio={studio} state={state} onNeedKey={() => setKeysOpen(true)} />
            <div className="side">
              <Presets studio={studio} state={state} />
              <VoiceSettings studio={studio} state={state} onSave={() => setToSave(state)} />
            </div>
            <Takes studio={studio} state={state} onSave={setToSave} />
          </div>
          <ApiKeys studio={studio} keys={state.api_keys} open={keysOpen} onOpenChange={setKeysOpen} />
          <ConnectAi state={state} open={aiOpen} onOpenChange={setAiOpen} />
          <SavePreset studio={studio} setup={toSave} onClose={() => setToSave(null)} />
        </>
      )}
    </main>
  );
}
