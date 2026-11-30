import { useState } from 'react'
import { Sparkles, Bot, ChartColumn, LifeBuoy, Palette, Ticket, Check, Heart } from 'lucide-react'
import { useApp } from '../app/context'
import { useNav } from '../app/nav'
import { usePlus, PLUS_PRICE } from '../lib/plus'
import { fmtDate } from '../lib/format'
import { Badge, Button, Card, List, Row, ScreenHeader, Section, Sheet } from '../components/ui'
import { WaveBand } from '../components/Waves'

const FEATURES = [
  { icon: Bot, key: 'plusF_ai' },
  { icon: ChartColumn, key: 'plusF_stats' },
  { icon: LifeBuoy, key: 'plusF_sos' },
  { icon: Palette, key: 'plusF_look' },
  { icon: Ticket, key: 'plusF_deals' },
]

const FREE = ['plusFree_mentor', 'plusFree_sos', 'plusFree_chat', 'plusFree_coins']

// Преміум-версія SchoolBuddy Plus (прототип: оплата не проводиться)
export default function Plus() {
  const { t, me, lang, toast, ask } = useApp()
  const nav = useNav()
  const { plus, active, activate, cancel } = usePlus(me.id)
  const [checkout, setCheckout] = useState(false)

  const buy = () => {
    activate()
    setCheckout(false)
    toast(t('plusActivated'))
  }
  const stop = async () => {
    if (await ask({ title: t('plusCancel'), text: t('plusCancelText'), danger: true, confirm: t('plusCancel') })) cancel()
  }

  return (
    <>
      <ScreenHeader title="SchoolBuddy Plus" onBack={nav.pop} backLabel={t('back')} />
      <div className="scroll-area flex-1 px-4 pb-8">
        <WaveBand className="-mx-4" variant="a">
          <div className="flex h-36 flex-col items-center justify-center text-center">
            <Sparkles className="size-8" />
            <div className="mt-2 font-display text-[30px] font-semibold leading-9 tracking-wide">SchoolBuddy Plus</div>
            <div className="mt-1 text-[13.5px] opacity-80">{t('plusTagline')}</div>
          </div>
        </WaveBand>

        <Card className="mt-4 p-4">
          {active ? (
            <>
              <div className="flex items-center gap-2 text-[16px] font-semibold"><Check className="size-5 text-ok" />{t('plusActive')}</div>
              <p className="mt-1 text-[13px] text-muted">{t('plusUntil', { date: fmtDate(plus.until, lang, { day: 'numeric', month: 'long', year: 'numeric' }) })}</p>
              <Button variant="ghost" size="sm" className="mt-2 -ml-3" onClick={stop}>{t('plusCancel')}</Button>
            </>
          ) : (
            <>
              <div className="flex items-baseline gap-1.5">
                <span className="font-display text-[34px] font-semibold leading-10 tabular">{PLUS_PRICE} Kč</span>
                <span className="text-[14px] text-muted">/ {t('plusYear')}</span>
              </div>
              <p className="mt-1 text-[13px] text-muted">{t('plusPerMonth')}</p>
              <Button variant="primary" size="lg" full icon={Sparkles} className="mt-3" onClick={() => setCheckout(true)}>{t('plusGet')}</Button>
            </>
          )}
        </Card>

        <Section title={t('plusWhat')}>
          <List>
            {FEATURES.map(({ icon: Icon, key }) => (
              <Row key={key} chevron={false} left={<span className="grid size-9 place-items-center rounded-xl bg-raised"><Icon className="size-[18px]" /></span>}
                title={t(key)} subtitle={t(key + '_d')} right={active ? <Check className="size-4 text-ok" /> : undefined} />
            ))}
          </List>
        </Section>

        <Section title={t('plusFreeTitle')}>
          <Card className="p-4">
            <div className="flex items-center gap-2 text-[14px] font-medium"><Heart className="size-4 text-muted" />{t('plusFreeLead')}</div>
            <ul className="mt-2 space-y-1.5">
              {FREE.map((k) => <li key={k} className="flex items-center gap-2 text-[13.5px] text-muted"><Check className="size-3.5 shrink-0" />{t(k)}</li>)}
            </ul>
          </Card>
        </Section>

        <p className="mt-5 text-center text-[12px] leading-5 text-faint"><Badge tone="info">{t('plusPrototype')}</Badge><br />{t('plusPrototypeText')}</p>
      </div>

      <Sheet open={checkout} onClose={() => setCheckout(false)} title={t('plusCheckout')}
        footer={<Button variant="primary" full icon={Sparkles} onClick={buy}>{t('plusPay', { price: PLUS_PRICE })}</Button>}>
        <div className="flex items-center justify-between rounded-2xl border border-line p-4">
          <div>
            <div className="text-[15px] font-medium">SchoolBuddy Plus</div>
            <div className="text-[12.5px] text-muted">{t('plusYearly')}</div>
          </div>
          <div className="font-display text-[22px] font-semibold tabular">{PLUS_PRICE} Kč</div>
        </div>
        <p className="mt-3 text-[12.5px] leading-5 text-muted">{t('plusCheckoutNote')}</p>
      </Sheet>
    </>
  )
}
