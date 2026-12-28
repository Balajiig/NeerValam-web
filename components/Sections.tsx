import { amounts, donateFaq, faqs, goals, inr, plan, pledgeFaq, promises, steps, ways } from "@/lib/content";
import HeroScene from "./HeroScene";
import PondScroll from "./PondScroll";

export function Hero({ pay }: { pay: boolean }) {
  return (
    <>
      <section className="hero">
        <HeroScene />
        <div className="in">
          <h1>Be the reason a lake lives again</h1>
          <p>India’s ponds are filling with silt. Join the people digging them out, one village at a time.</p>
          <div className="row2">
            <a className="btn" href="/membership">
              Join the movement
            </a>
            <a className="btn alt" href="/donate">
              {pay ? "Donate" : "Pledge funds"}
            </a>
          </div>
        </div>
      </section>
      <section className="strip" aria-label="Our goals">
        <div className="in">
          {goals.map((g) => (
            <div key={g.value}>
              <b>{g.value}</b>
              {g.label}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export function Mission({ pay }: { pay: boolean }) {
  return (
    <section className="band mis" id="mission">
      <div className="in">
        <div>
          <h2>
            Our mission is to restore silted ponds, lakes, tanks and streams with the communities that own them, and stay until local
            people can look after them.
          </h2>
          <p className="lead">
            Neer Valam (<span lang="ta">நீர் வளம்</span>) means water wealth. We measure what each site gains, so everyone can see the result.
          </p>
        </div>
        <div className="give">
          <strong>{pay ? "Choose an amount to give" : "Choose an amount to pledge"}</strong>
          <p>{pay ? "You get a receipt as soon as your payment is confirmed." : "No money is taken today."}</p>
          <div className="chips">
            {amounts.map((a) => (
              <a key={a} href={`/donate?amount=${a}`}>
                ₹{inr(a)}
              </a>
            ))}
            <a href="/donate?amount=other">Other amount</a>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhyPond() {
  return (
    <section className="band why">
      <div className="in">
        <div className="txt">
          <h2>The pond is still there. The space for water is not.</h2>
          <p className="lead">
            Every monsoon washes soil into ponds and tanks. Over the years they grow shallow, overflow early and dry out sooner, and
            nearby wells are recharged less.
          </p>
          <p className="lead">Removing the silt gives that space back. Keep scrolling and watch it happen.</p>
        </div>
        <PondScroll />
      </div>
    </section>
  );
}

export function Method() {
  return (
    <section className="band" id="method">
      <div className="in">
        <h2>How we bring a water body back</h2>
        <ol className="steps">
          {steps.map((s) => (
            <li key={s.title}>
              <svg viewBox="0 0 48 48" aria-hidden="true">
                <path d={s.icon} />
              </svg>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

export function WaysIn() {
  return (
    <section className="band help">
      <div className="in">
        <h2>Pick your way in</h2>
        <div className="ways">
          {ways.map((w) => (
            <a key={w.title} href={w.href}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
              <strong>{w.action}</strong>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Voice() {
  return (
    <section className="band voice">
      <div className="in">
        <h2>Have a following? Give a lake your voice.</h2>
        <div>
          <p className="lead">Creators, artists, athletes and public figures can visit a site, tell its story and rally others to restore it.</p>
          <a className="btn" href="/membership?role=creator">
            Lend your voice
          </a>
        </div>
      </div>
    </section>
  );
}

export function Plan() {
  const most = Math.max(...plan.map((p) => p.sites));
  return (
    <section className="band" id="plan" style={{ background: "var(--mist)" }}>
      <div className="in">
        <h2>Our plan for the first five years</h2>
        <p className="lead">
          We start small, learn what each site really costs, then grow with partners. Digging follows the dry season in each region.
        </p>
        <div className="rows">
          {plan.map((p) => {
            const size = `${(p.sites / most) * 100}%`;
            return (
              <div key={p.year}>
                <div className="col">
                  <i style={{ height: size, "--w": size } as React.CSSProperties} />
                </div>
                <b>
                  {inr(p.sites)} <small>sites</small>
                </b>
                <h3>{p.year}</h3>
                <p>{p.text}</p>
              </div>
            );
          })}
        </div>
        <p className="sum">
          The ten-year goal assumes we keep restoring about 1,900 sites a year after year five, and that each site regains an average of 3
          crore litres and fills once every monsoon after it is finished. These are planning figures that we will replace with measured
          results.
        </p>
      </div>
    </section>
  );
}

export function Trust() {
  return (
    <section className="band trust">
      <div className="in">
        <div>
          <h2>What you can hold us to</h2>
          <p className="lead">Trust is earned site by site. These are our working rules.</p>
        </div>
        <ul>
          {promises.map((p) => (
            <li key={p.title}>
              <h3>{p.title}</h3>
              <p>{p.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function Faq({ pay }: { pay: boolean }) {
  return (
    <section className="band faq" id="questions">
      <div className="in">
        <h2>Questions people ask</h2>
        <div>
          {[pay ? donateFaq : pledgeFaq, ...faqs].map((f, i) => (
            <details key={f.q} open={i === 0}>
              <summary>{f.q}</summary>
              <p>{f.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
