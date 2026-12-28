"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { joinHints, joinPage, roles, roleText, rolesWithWaterBody, states } from "@/lib/content";
import { useChoices } from "./Choices";
import MemberCard from "./MemberCard";
import { useForm } from "./useForm";

export default function JoinForm() {
  const { role, setRole } = useChoices();
  const [name, setName] = useState("");
  const [district, setDistrict] = useState("");
  const router = useRouter();
  const form = useForm("/api/join", "Your card is ready. Opening it now…", (reply) => reply.next && router.push(reply.next), false, joinHints);

  // Joins a field to its error, so a screen reader reads both.
  const field = (key: string) => ({ name: key, "aria-invalid": Boolean(form.errors[key]), "aria-describedby": form.errors[key] ? `${key}-error` : undefined });
  const error = (key: string) =>
    form.errors[key] ? (
      <span className="err" id={`${key}-error`}>
        {form.errors[key]}
      </span>
    ) : null;

  return (
    <section className="band join">
      <div className="in">
        <div className="gift">
          <h1>{joinPage.title}</h1>
          <p className="lead">{joinPage.lead}</p>
          <div className="tilt" aria-hidden="true">
            <MemberCard name={name.trim()} role={role} district={district.trim()} />
          </div>
        </div>
        <form onSubmit={form.submit} onChange={form.changed} noValidate aria-label="Become a member">
          <div className="w">
            <label htmlFor="name">Full name</label>
            <input id="name" {...field("name")} autoComplete="name" required maxLength={100} value={name} onChange={(e) => setName(e.target.value)} />
            {error("name")}
          </div>
          <div>
            <label htmlFor="mobile">Mobile number</label>
            <input id="mobile" {...field("mobile")} type="tel" autoComplete="tel" required pattern="[+0-9 \-]{10,16}" maxLength={16} />
            {error("mobile")}
          </div>
          <div>
            <label htmlFor="email">
              Email <small>(optional)</small>
            </label>
            <input id="email" {...field("email")} type="email" autoComplete="email" maxLength={120} />
            {error("email")}
          </div>
          <div>
            <label htmlFor="state">State or union territory</label>
            <select id="state" {...field("state")} required defaultValue="">
              <option value="">Choose one</option>
              {states.map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
            {error("state")}
          </div>
          <div>
            <label htmlFor="district">District</label>
            <input id="district" {...field("district")} required maxLength={80} value={district} onChange={(e) => setDistrict(e.target.value)} />
            {error("district")}
          </div>
          <fieldset className="w" aria-describedby={form.errors.role ? "role-error" : undefined}>
            <legend>How do you want to help?</legend>
            {error("role")}
            <div className="roles">
              {roles.map((r, i) => (
                <label key={r}>
                  <input {...field("role")} type="radio" value={r} required checked={role === r} onChange={() => setRole(r)} aria-labelledby={`role-${i}`} aria-describedby={`role-${i}-text`} />
                  <span>
                    <b id={`role-${i}`}>{r}</b>
                    <small id={`role-${i}-text`}>{roleText[r]}</small>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>
          {rolesWithWaterBody.includes(role) && (
            <div className="w">
              <label htmlFor="water_body">Water body name and village</label>
              <input id="water_body" {...field("water_body")} required maxLength={200} />
              {error("water_body")}
            </div>
          )}
          <details className="w more">
            <summary>
              Add skills or equipment <small>(optional)</small>
            </summary>
            <textarea name="note" rows={3} maxLength={1000} aria-label="Skills or equipment" />
          </details>
          <div className="w">
            <label className="chk">
              <input type="checkbox" {...field("consent")} required />
              <span>
                I am 18 or older, and I agree that Neer Valam Foundation may store these details and contact me about its work. I can ask
                for them to be deleted.
              </span>
            </label>
            {error("consent")}
          </div>
          <input className="trap" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
          <div className="w">
            <button className="btn" disabled={form.sending}>
              Get my member card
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
