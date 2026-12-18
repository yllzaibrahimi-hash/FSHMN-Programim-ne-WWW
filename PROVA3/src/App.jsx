import React, { useState } from "react";
import { items } from "./data.js";
import { selectExpenses, sumExpenses, isOver } from "./logic.js";

const budget = 20;
function Card({ item }) {
  
  return <article className="card">
  </article>;
}
//4. Në App lidhe select me useState, value dhe onChange. Fillo me “Të gjitha”. Pas çdo zgjedhjeje përdor funksionet e mësipërme.
 //Shfaq totalin në euro dhe “Buxheti u tejkalua” ose “Brenda buxhetit”. Për kategorinë bosh shfaq edhe “Nuk ka shpenzime”.

export default function App() {
  const [query, setQuery] = useState("");
  return <main>
    <h1>Menaxhimi i shpenzimeve</h1>
    <label>Kategoria <input value={e => onChange() } /> <select >
        <option>Të gjitha</option><option>Ushqim</option><option>Transport</option>
        <option>Studime</option><option>Argëtim</option>
      </select></label>
    <div className="grid"></div>
    //Me map dhe key={item.id} krijo një Card për çdo shpenzim të filtruar. Kalo item si prop dhe shfaq titullin, kategorinë dhe shumën në eu
  </main>;
}
