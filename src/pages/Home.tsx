import { Hero } from '../components/sections/Hero'
import { Value } from '../components/sections/Value'
import { Features } from '../components/sections/Features'
import { Unified } from '../components/sections/Unified'
import { About, HowItWorks, Why } from '../components/sections/Story'
import { Faq, FinalCta, Pricing } from '../components/sections/Closing'
import { Contact } from '../components/sections/Contact'

export function Home() {
  return (
    <>
      <Hero /><Value /><Features /><Unified /><HowItWorks /><Why /><About /><Pricing /><Faq /><Contact /><FinalCta />
    </>
  )
}
