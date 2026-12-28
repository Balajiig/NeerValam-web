import Image from "next/image";

const rings = [[62, 28], [102, 47], [148, 69], [200, 94], [258, 122]];
type Props = { name?: string; role?: string; district?: string; issued?: { id: string; joined: string; qr: string } };

/** The ID card. Without `issued` it is only a preview: no ID, no code to scan, and it says so. */
export default function MemberCard({ name = "", role, district, issued }: Props) {
  const size = [...name].length > 30 ? "xlong" : [...name].length > 18 ? "long" : "";
  return (
    <div className="cardbox">
      <div className="mcard" id={issued ? "card" : undefined}>
        <svg viewBox="0 0 430 271" preserveAspectRatio="xMaxYMax slice" fill="none" stroke="#ececea" strokeWidth="1.2" aria-hidden="true">
          {rings.map(([rx, ry]) => (
            <ellipse key={rx} cx="350" cy="150" rx={rx} ry={ry} />
          ))}
        </svg>
        <div className="ctop">
          <Image src="/logo.png" alt="Neer Valam Foundation" width={945} height={372} preload unoptimized />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          {issued ? <img className="qr" src={issued.qr} alt="Code to check this card" /> : <em>Preview</em>}
        </div>
        <b className={`${size} ${name ? "" : "empty"}`}>{name || "Your name here"}</b>
        <span className="crole">{role || "Member"}</span>
        <dl>
          <div>
            <dt>Member ID</dt>
            <dd className={issued ? "" : "empty"}>{issued?.id ?? "Your ID appears here"}</dd>
          </div>
          {district && (
            <div>
              <dt>District</dt>
              <dd>{district}</dd>
            </div>
          )}
          {issued && (
            <div>
              <dt>Joined</dt>
              <dd>{issued.joined}</dd>
            </div>
          )}
        </dl>
      </div>
    </div>
  );
}
