import type { Letter } from '../content/morse'
import { useSettings } from '../lib/settings'
import type { Prompt } from '../lib/usePlayer'
import Bead from './Bead'
import Icon from './Icon'
import Rhythm from './Rhythm'
import SoundSwitches from './SoundSwitches'

interface Props {
  prompt: Prompt
  /** The answer, once it's been given. */
  answer?: Letter | null
}

/** The sound being asked about: replay it, or turn on "show it" to see its rhythm. */
export default function Listen({ prompt, answer }: Props) {
  const { showIt } = useSettings().settings
  return (
    <div className="listen">
      <button type="button" className="prompt" onClick={prompt.replay}>
        <Bead look={answer ? 'gold' : undefined}>{answer ?? <Icon name={prompt.playing ? 'play' : 'replay'} />}</Bead>
        <span>{prompt.started ? 'hear it again' : 'hear it'}</span>
      </button>
      <SoundSwitches />
      <div className="rhythm-row">{showIt && prompt.started && <Rhythm text={prompt.text} shown={prompt.shown} />}</div>
    </div>
  )
}
