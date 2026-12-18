"use client";

import { useState } from "react";

type Props = { sujets: string[] };

const champ = "w-full border-2 border-encre bg-fond px-3 py-2 text-lg outline-none focus:border-bleu";

// maquette : rien n'est envoyé
export function FormulaireContact({ sujets }: Props) {
  const [envoye, setEnvoye] = useState(false);

  if (envoye) {
    return <p className="etiquette bg-anis text-xl text-noir">Merci, message bien reçu ! (maquette : rien n&apos;a été envoyé)</p>;
  }

  return (
    <form
      className="grid gap-4 sm:grid-cols-2"
      onSubmit={(e) => {
        e.preventDefault();
        setEnvoye(true);
      }}
    >
      <label className="font-semibold">
        Nom
        <input required className={champ} name="nom" />
      </label>
      <label className="font-semibold">
        E-mail
        <input required type="email" className={champ} name="email" />
      </label>
      <label className="font-semibold sm:col-span-2">
        Sujet
        <select className={champ} name="sujet">
          {sujets.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
      </label>
      <label className="font-semibold sm:col-span-2">
        Message
        <textarea required rows={6} className={champ} name="message" />
      </label>
      <div>
        <button type="submit" className="bg-encre px-6 py-3 text-lg font-bold uppercase tracking-wide text-fond hover:bg-bleu hover:text-creme">
          Envoyer
        </button>
      </div>
    </form>
  );
}
