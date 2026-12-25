import { useTranslation } from 'react-i18next';
import { ArchitectureDiagram } from '@/components/home/ArchitectureDiagram';
import { EcosystemElevation } from '@/components/home/EcosystemElevation';
import { ProductFeatureCard } from '@/components/product/ProductFeatureCard';
import { ProductRow } from '@/components/product/ProductRow';
import { ArrowLink } from '@/components/ui/ArrowLink';
import { LocaleLink } from '@/components/ui/LocaleLink';
import { PrincipleList } from '@/components/ui/PrincipleList';
import { Section } from '@/components/ui/Section';
import { buttonStyles } from '@/components/ui/styles';
import { UpdateList } from '@/components/UpdateList';
import { PATHS } from '@/config/routes';
import { products } from '@/content/products';
import { updates } from '@/content/updates';

const POSITIONING = ['independent', 'unified', 'global'] as const;
const ENGINEERING = ['evidence', 'simple', 'open', 'bilingual'] as const;
const TRUST_POINTS = ['consent', 'isolation', 'tracking'] as const;
const VISION = ['now', 'next', 'later'] as const;
const LATEST_UPDATES = 3;

function Hero() {
  const { t } = useTranslation();
  return (
    <section className="on-navy bg-navy-900 text-on-navy">
      <div className="container-page grid gap-14 pt-14 pb-16 md:pt-20 lg:gap-16 lg:pb-20">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] lg:items-end lg:gap-16">
          <h1 className="text-display">
            <span className="block">{t('brand.messageLines.ecosystem')} </span>
            <span className="block">{t('brand.messageLines.products')} </span>
            <span className="block text-blue-300">{t('brand.messageLines.vision')}</span>
          </h1>
          <div className="space-y-7">
            <p className="max-w-xl text-lg text-on-navy-muted">{t('home.lead')}</p>
            <div className="flex flex-wrap gap-3">
              <LocaleLink to={PATHS.products} className={buttonStyles()}>
                {t('home.ctaProducts')}
              </LocaleLink>
              <LocaleLink to={PATHS.platform} className={buttonStyles('onNavy')}>
                {t('home.ctaPlatform')}
              </LocaleLink>
            </div>
          </div>
        </div>
        <EcosystemElevation />
      </div>
    </section>
  );
}

function Introduction() {
  const { t } = useTranslation();
  return (
    <Section title={t('home.introTitle')}>
      <p className="text-xl font-semibold text-balance">{t('home.introLead')}</p>
      <p className="mt-5 max-w-2xl text-ink-muted">{t('home.introBody')}</p>
      <dl className="mt-10 grid gap-8 sm:grid-cols-3">
        {POSITIONING.map((key) => (
          <div key={key}>
            <dt className="border-t-2 border-blue-600 pt-4 font-semibold">
              {t(`home.positioning.${key}.title`)}
            </dt>
            <dd className="mt-2 text-sm text-ink-muted">{t(`home.positioning.${key}.body`)}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

function FeaturedProducts() {
  const { t } = useTranslation();
  // Products with a real screenshot get a card. The others that are being built are listed below.
  const others = products.filter(({ image, status }) => !image && status !== 'planned');
  return (
    <Section
      title={t('home.productsTitle')}
      lead={<p>{t('home.productsLead')}</p>}
      tone="paper"
      layout="stack"
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {products.map(
          (product) =>
            product.image && (
              <ProductFeatureCard key={product.id} product={product} image={product.image} />
            ),
        )}
      </div>
      <ul className="mt-10 border-b border-line">
        {others.map((product) => (
          <ProductRow key={product.id} product={product} />
        ))}
      </ul>
      <div className="mt-8">
        <ArrowLink to={PATHS.products}>{t('home.productsAll')}</ArrowLink>
      </div>
    </Section>
  );
}

function Trust() {
  const { t } = useTranslation();
  return (
    <section className="on-navy bg-navy-900 text-on-navy">
      <div className="container-page grid gap-10 section-y lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-20">
        <div>
          <h2 className="max-w-2xl text-3xl">{t('home.trustTitle')}</h2>
          <p className="mt-6 max-w-xl text-lg text-on-navy-muted">{t('home.trustBody')}</p>
          <div className="mt-6">
            <ArrowLink to={PATHS.trust} onNavy>
              {t('home.trustLink')}
            </ArrowLink>
          </div>
        </div>
        <ul className="self-end">
          {TRUST_POINTS.map((key) => (
            <li key={key} className="border-t border-navy-700 py-5">
              {t(`home.trustPoints.${key}`)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Vision() {
  const { t } = useTranslation();
  return (
    <Section title={t('home.visionTitle')} lead={<p>{t('home.visionLead')}</p>} layout="stack">
      <ol className="grid gap-8 md:grid-cols-3">
        {VISION.map((key) => (
          <li key={key} className="border-t-2 border-ink pt-5">
            <p className="text-sm font-semibold text-blue-600">{t(`home.vision.${key}.stage`)}</p>
            <h3 className="mt-2 text-xl">{t(`home.vision.${key}.title`)}</h3>
            <p className="mt-2 text-ink-muted">{t(`home.vision.${key}.body`)}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Component() {
  const { t } = useTranslation();
  return (
    <>
      <Hero />
      <Introduction />
      <FeaturedProducts />
      <Section
        title={t('home.architectureTitle')}
        lead={
          <>
            <p>{t('home.architectureLead')}</p>
            <p className="mt-4">
              <ArrowLink to={PATHS.platform}>{t('home.architectureLink')}</ArrowLink>
            </p>
          </>
        }
      >
        <ArchitectureDiagram />
      </Section>
      <Section title={t('home.engineeringTitle')} tone="paper">
        <PrincipleList
          items={ENGINEERING.map((key) => ({
            title: t(`home.engineering.${key}.title`),
            body: t(`home.engineering.${key}.body`),
          }))}
        />
      </Section>
      <Trust />
      <Vision />
      <Section title={t('home.updatesTitle')} tone="paper">
        <UpdateList updates={updates.slice(0, LATEST_UPDATES)} />
        <div className="mt-6">
          <ArrowLink to={PATHS.updates}>{t('home.updatesAll')}</ArrowLink>
        </div>
      </Section>
    </>
  );
}
