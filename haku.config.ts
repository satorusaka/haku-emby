import { defineExtension } from 'haku-sdk/extension'
import { added, library, unfinished, watching } from './src/capabilities.ts'
import continueWidget from './src/continue.ts'
import libraryWidget from './src/library.ts'
import recentWidget from './src/recent.ts'
import watchingWidget from './src/watching.ts'

export default defineExtension({
  id: 'satorusaka.emby',
  title: 'Emby',
  description: 'Who is watching, where you left off and what’s new, from your own Emby.',
  icon: 'smart_display',
  iconFile: 'icon.png',
  repository: 'satorusaka/haku-emby',
  version: '1.0.1',
  haku: '0.2.0',
  widgets: [watchingWidget, continueWidget, recentWidget, libraryWidget],
  capabilities: [watching, unfinished, added, library],
  settings: [
    { key: 'address', label: 'Emby address', type: 'address' },
    { key: 'apiKey', label: 'API key', secret: true },
  ],
  apiKey: { setting: 'apiKey', create: { setting: 'address', path: '/web/index.html#!/apikeys' } },
  runtime: {
    module: 'src/module.ts',
    refreshSeconds: 15,
    local: [{ setting: 'address', protocols: ['http', 'https', 'ws', 'wss'], purpose: 'Reads what is playing and what is in your library' }],
    sendTo: { apiKey: ['local:address'] },
  },
})
