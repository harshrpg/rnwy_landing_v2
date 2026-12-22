"use client";

import { useState } from "react";

const number = new Intl.NumberFormat("en-IE");

export function Savings() {
  const [clients, setClients] = useState(150);
  const [minutes, setMinutes] = useState(150);
  const returns = clients * 6;
  const before = (minutes * returns) / 60;
  const after = (45 * returns) / 60;
  return (
    <section className="estimate block">
      <div className="wrap pair">
        <div>
          <p className="kicker">Estimated time savings</p>
          <h2>
            What would you do with <em>{number.format(before - after)} extra hours?</em>
          </h2>
          <p>
            Try your practice’s numbers. We’ve assumed six VAT3 returns per client each year and 45 minutes
            per return with RNWY, including your review.
          </p>
          <p className="fine">
            This is an estimate for the planned filing service. We haven’t measured these savings in practice
            yet.
          </p>
        </div>
        <div className="calculator">
          <label htmlFor="clients">
            VAT clients <b>{clients}</b>
          </label>
          <input
            id="clients"
            type="range"
            min="1"
            max="500"
            value={clients}
            onChange={(event) => setClients(event.target.valueAsNumber)}
          />
          <label htmlFor="time">
            Time per return today{" "}
            <b>
              {Math.floor(minutes / 60)}h {minutes % 60}m
            </b>
          </label>
          <input
            id="time"
            type="range"
            min="45"
            max="300"
            step="15"
            value={minutes}
            onChange={(event) => setMinutes(event.target.valueAsNumber)}
            aria-valuetext={minutes + " minutes"}
          />
          <output htmlFor="clients time">
            <strong>{number.format(before - after)} hours freed per year</strong>
            <span className="hours" aria-hidden="true">
              <span style={{ width: (45 / minutes) * 100 + "%" }} />
            </span>
            {number.format(returns)} returns · {number.format(before)} hours today · {number.format(after)}{" "}
            with RNWY
          </output>
        </div>
      </div>
    </section>
  );
}
