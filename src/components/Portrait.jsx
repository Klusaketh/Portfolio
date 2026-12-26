import { profile } from '../data/portfolio.js'
import { asset, isSet } from '../lib/utils.js'

export default function Portrait() {
  const hasPhoto = isSet(profile.photo)
  return (
    <div className="portrait">
      <img src={asset(hasPhoto ? profile.photo : 'me.svg')} alt={hasPhoto ? 'Portrait of ' + profile.displayName : ''}
        width="1312" height="1199" draggable="false" fetchPriority="high" />
    </div>
  )
}
