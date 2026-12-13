import { createRoot } from 'react-dom/client'
import 'lxgw-wenkai-webfont/lxgwwenkai-regular.css'
import './reading/reading.css'
import './reading/cards.css'
import Notebook from './reading/Notebook'
import chapters from '../data/reading.json'

createRoot(document.getElementById('root')!).render(<Notebook chapters={chapters} />)
