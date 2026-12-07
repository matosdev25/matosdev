import { contact } from '@/data/site';
import { TypeSequence } from './TypeSequence';
import type { HomeProps } from './HomeSection';

const session = '> whoami\ncreative_development_studio\n\n> capabilities\n✓ web\n✓ branding\n✓ content\n✓ automation\n✓ products\n\n> status\nAVAILABLE_FOR_NEW_PROJECTS';
export function BuildConsole({ messages }: HomeProps) {
  const c = messages.home.console;
  return <div className="build-terminal">
    <div className="terminal-bar system-label"><span aria-hidden="true">● ● ●</span><span>matosdev@studio:~$</span><span>026</span></div>
    <TypeSequence text={session} label={c.accessible} />
    <a className="terminal-command" href={contact.project} aria-label={messages.hero.start}>&gt; start_project <span aria-hidden="true">↵</span></a>
  </div>;
}
