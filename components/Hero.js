import Icon from './Icon';
import { profile, stack } from '@/lib/data';

const T = ({ c, children }) => <span className={`tk-${c}`}>{children}</span>;

function CodeWindow() {
  return (
    <div className="code" aria-hidden="true">
      <div className="code__bar">
        <span className="dots"><i /><i /><i /></span>
        <span className="code__tab is-active">featured-product.liquid</span>
        <span className="code__tab">theme.js</span>
      </div>
      <pre className="code__body">
        <code>
          <span className="ln">1</span><T c="c">{'{% comment %} Custom OS 2.0 section {% endcomment %}'}</T>{'\n'}
          <span className="ln">2</span><T c="t">{'{%'}</T> <T c="k">assign</T> product = section.settings.product <T c="t">{'%}'}</T>{'\n'}
          <span className="ln">3</span>{'\n'}
          <span className="ln">4</span><T c="p">{'<section'}</T> <T c="a">class</T>=<T c="s">&quot;featured-product&quot;</T><T c="p">{'>'}</T>{'\n'}
          <span className="ln">5</span>{'  '}<T c="p">{'<h2>'}</T><T c="t">{'{{'}</T> product.title <T c="t">{'}}'}</T><T c="p">{'</h2>'}</T>{'\n'}
          <span className="ln">6</span>{'  '}<T c="t">{'{%'}</T> <T c="k">for</T> block <T c="k">in</T> section.blocks <T c="t">{'%}'}</T>{'\n'}
          <span className="ln">7</span>{'    '}<T c="t">{'{%'}</T> <T c="k">render</T> <T c="s">&apos;product-block&apos;</T>, block: block <T c="t">{'%}'}</T>{'\n'}
          <span className="ln">8</span>{'  '}<T c="t">{'{%'}</T> <T c="k">endfor</T> <T c="t">{'%}'}</T>{'\n'}
          <span className="ln">9</span>{'  '}<T c="p">{'<span>'}</T><T c="t">{'{{'}</T> product.price <T c="f">| money</T> <T c="t">{'}}'}</T><T c="p">{'</span>'}</T>{'\n'}
          <span className="ln">10</span><T c="p">{'</section>'}</T><span className="caret" />{'\n'}
        </code>
      </pre>
      <div className="code__status">
        <span><i className="dot dot--live" /> shopify theme dev</span>
        <span>Liquid · UTF-8</span>
      </div>
    </div>
  );
}

function ProductCard() {
  return (
    <div className="hero-card" aria-hidden="true">
      <div className="hero-card__img">
        <span className="hero-card__badge">New</span>
        <div className="hero-card__shape" />
      </div>
      <div className="hero-card__body">
        <div className="sk sk--w70" />
        <div className="sk sk--w40" />
        <div className="hero-card__row">
          <div className="swatches"><i /><i /><i /></div>
          <div className="hero-card__btn">Add to cart</div>
        </div>
      </div>
    </div>
  );
}

export default function Hero() {
  const marquee = stack.flatMap((s) => s.items);

  return (
    <section className="hero" id="top">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>

      <div className="container hero__inner">
        <div className="hero__copy">
          <p className="pill" data-reveal>
            <i className="dot dot--live" /> Available for New Projects
          </p>

          <h1 className="hero__title" data-reveal style={{ '--d': '80ms' }}>
            Building Shopify Experiences That <em>Look Better</em>, Work Faster, and Convert Smarter.
          </h1>

          <p className="hero__lead" data-reveal style={{ '--d': '160ms' }}>
            I&apos;m Paulo Figueroa, a Shopify Developer specializing in custom Liquid development,
            high-converting landing pages, and e-commerce optimization. I help businesses transform
            designs and ideas into fast, scalable, and conversion-focused Shopify experiences.
          </p>

          <div className="hero__ctas" data-reveal style={{ '--d': '240ms' }}>
            <a href="#contact" className="btn btn--primary">
              Start a Project <Icon name="arrow" size={18} />
            </a>
            <a href="#work" className="btn btn--ghost">
              Explore My Work
            </a>
          </div>

          <ul className="hero__meta" data-reveal style={{ '--d': '320ms' }}>
            <li><Icon name="pin" size={16} /> {profile.location}</li>
            <li><Icon name="code" size={16} /> 1+ year in web development</li>
          </ul>
        </div>

        <div className="hero__visual" data-reveal style={{ '--d': '200ms' }}>
          <CodeWindow />
          <ProductCard />
        </div>
      </div>

      <div className="marquee" aria-label="Technologies I work with">
        <div className="marquee__track">
          {[...marquee, ...marquee].map((t, i) => (
            <span key={i} aria-hidden={i >= marquee.length ? 'true' : undefined}>{t}</span>
          ))}
        </div>
      </div>
    </section>
  );
}
