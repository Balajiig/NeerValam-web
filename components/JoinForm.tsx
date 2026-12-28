"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { roles, rolesWithWaterBody, states } from "@/lib/content";
import { useChoices } from "./Choices";
import { useForm } from "./useForm";

const rings = [[62, 28], [102, 47], [148, 69], [200, 94], [258, 122]];

export default function JoinForm() {
  const { role, setRole } = useChoices();
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const router = useRouter();
  const form = useForm("/api/join", "Thank you. We have your form.", (reply) => {
    if (reply.next) return router.push(reply.next); // the new member card
    setName("");
    setDistrict("");
    setRole("");
  });

  return (
    <section className="band jo" id="join">
      <div className="in two">
        <div>
          <h1>Put your name to it</h1>
          <p className="lead">Tell us where you are and how you want to help. Your card fills in as you type, and you get your member ID straight away.</p>
          <div className="mcard" aria-hidden="true">
            <svg viewBox="0 0 430 271" preserveAspectRatio="xMaxYMax slice" fill="none" stroke="#e2e2df" strokeWidth="1.4">
              <ellipse cx="350" cy="196" rx="28" ry="12" stroke="#02b0fa" strokeWidth="2.4" />
              {rings.map(([rx, ry]) => (
                <ellipse key={rx} cx="350" cy="196" rx={rx} ry={ry} />
              ))}
            </svg>
            <Image src="/logo.png" alt="" width={945} height={372} />
            <b>{name.trim() || "Your name here"}</b>
            <span>{[role || "Member", district.trim()].filter(Boolean).join(" · ")}</span>
          </div>
          <p className="cap">Preview of your member card. No experience needed to join.</p>
        </div>
        <form onSubmit={form.submit} noValidate>
          <label>
            Full name
            <input name="name" autoComplete="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
          </label>
          <label>
            Mobile number
            <input name="mobile" type="tel" autoComplete="tel" required pattern="[+0-9 \-]{10,16}" maxLength={16} />
          </label>
          <label>
            Email <small>(optional, to receive your card link)</small>
            <input name="email" type="email" autoComplete="email" maxLength={120} />
          </label>
          <label>
            I want to join as
            <select name="role" required value={role} onChange={(e) => setRole(e.target.value)}>
              <option value="">Choose one</option>
              {roles.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </label>
          <label>
            State or union territory
            <select name="state" required defaultValue="">
              <option value="">Choose one</option>
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </label>
          <label>
            District
            <input name="district" required maxLength={80} value={district} onChange={(e) => setDistrict(e.target.value)} />
          </label>
          {rolesWithWaterBody.includes(role) && (
            <label className="w">
              Water body name and village
              <input name="water_body" required maxLength={200} />
            </label>
          )}
          <label className="w">
            Skills, equipment or anything else <small>(optional)</small>
            <textarea name="note" rows={3} maxLength={1000} />
          </label>
          <label className="w chk">
            <input type="checkbox" name="consent" required />
            <span>
              I am 18 or older, and I agree that Neer Valam Foundation may store these details and contact me about its work. I can ask
              for them to be deleted.
            </span>
          </label>
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="w">
            <button className="btn" disabled={form.sending}>
              Become a member
            </button>
          </div>
          <p className={form.className} role="status">
            {form.message}
          </p>
        </form>
      </div>
    </section>
  );
}
