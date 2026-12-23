import type { Metadata } from 'next'
import FasciatsuPage from './FasciatsuPage'

export const metadata: Metadata = {
  title: 'Fasciatsu: Myofascial Shiatsu | North Hand Institute of Massage Education',
  description:
    'Fasciatsu is a 15 CE hour, NCBTMB approved, hands-on course for licensed massage therapists: myofascial shiatsu along the meridian stretch positions, done on the massage table.',
}

export default function Page() {
  return <FasciatsuPage />
}
