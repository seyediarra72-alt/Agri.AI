import React, { useState, useRef } from "react";

const Send = () => <span>➤</span>;
const Loader2 = () => <span>⏳</span>;
const Sun = () => <span>☀️</span>;
const Cloud = () => <span>☁️</span>;
const CloudRain = () => <span>🌧️</span>;
const CloudFog = () => <span>🌫️</span>;
const CloudLightning = () => <span>⛈️</span>;
const Sprout = () => <span>🌱</span>;
const Globe2 = () => <span>🌍</span>;
const Calculator = () => <span>🧮</span>;
const Camera = () => <span>📷</span>;
const MessageCircle = () => <span>💬</span>;
const AlertTriangle = () => <span>⚠️</span>;
const Droplets = () => <span>💧</span>;
const Thermometer = () => <span>🌡️</span>;
const MapPin = () => <span>📍</span>;
const Wheat = () => <span>🌾</span>;
const ImageIcon = () => <span>🖼️</span>;
/* ---------------------------------------------------------------------- */
/*  REFERENCE DATA — illustrative / general figures, not survey data.     */
/*  Always labelled to the user as needing local validation.              */
/* ---------------------------------------------------------------------- */

const LANGS = [
  { code: "fr", label: "Français", promptName: "French" },
  { code: "en", label: "English", promptName: "English" },
  { code: "sw", label: "Kiswahili", promptName: "Swahili" },
  { code: "wo", label: "Wolof", promptName: "Wolof", beta: true },
  { code: "ln", label: "Lingala", promptName: "Lingala", beta: true },
];

const T = {
  fr: {
    appName: "Agri.AI",
    tagline: "Assistant agricole pour l'Afrique",
    tabChat: "Assistant",
    tabCountries: "Pays",
    tabWeather: "Météo",
    tabCalc: "Calculateur",
    tabDiag: "Diagnostic",
    chatPlaceholder: "Posez une question agricole…",
    chatSend: "Envoyer",
    chatWelcome:
      "Bonjour. Je peux vous aider sur les cultures, les sols, le calendrier agricole et les maladies des plantes. Que voulez-vous savoir ?",
    chatDisclaimer:
      "Réponses génériques basées sur des données générales — à valider avec un agent agricole local avant toute décision.",
    countriesDisclaimer:
      "Données de référence générales par pays. Le climat et les sols varient fortement à l'intérieur d'un même pays — à confirmer localement.",
    soil: "Sol",
    climate: "Climat",
    rainfall: "Précipitations",
    avgTemp: "Température moyenne",
    water: "Disponibilité en eau",
    profitableCrops: "Cultures rentables",
    droughtCrops: "Cultures résistantes à la sécheresse",
    weatherSelectCity: "Choisir une localité",
    weatherDisclaimer: "Données météo en direct (Open-Meteo).",
    current: "Conditions actuelles",
    forecast: "Prévisions sur 7 jours",
    loadingWeather: "Chargement des données météo…",
    calcCrop: "Culture",
    calcHectares: "Surface (hectares)",
    calcCostHa: "Coût / hectare (USD)",
    calcYieldHa: "Rendement / hectare (tonnes)",
    calcPrice: "Prix de vente (USD / tonne)",
    calcTotalCost: "Coût total",
    calcRevenue: "Revenu estimé",
    calcProfit: "Marge estimée",
    calcDisclaimer:
      "Valeurs indicatives moyennes — les prix et rendements réels varient fortement selon la saison, la région et la qualité des intrants.",
    diagUpload: "Charger une photo de la plante",
    diagAnalyze: "Analyser",
    diagPlaceholder: "Aucune photo sélectionnée",
    diagDisclaimer:
      "Estimation visuelle par IA, pas un diagnostic certifié. Confirmez avec un agronome ou un service de vulgarisation local avant tout traitement.",
    betaTag: "bêta",
  },
  en: {
    appName: "Agri.AI",
    tagline: "Agricultural assistant for Africa",
    tabChat: "Assistant",
    tabCountries: "Countries",
    tabWeather: "Weather",
    tabCalc: "Calculator",
    tabDiag: "Diagnosis",
    chatPlaceholder: "Ask a farming question…",
    chatSend: "Send",
    chatWelcome:
      "Hello. I can help with crops, soil, planting calendars, and plant diseases. What would you like to know?",
    chatDisclaimer:
      "General-knowledge answers — confirm with a local agricultural extension agent before acting.",
    countriesDisclaimer:
      "General reference data per country. Climate and soil vary a lot within a single country — confirm locally.",
    soil: "Soil",
    climate: "Climate",
    rainfall: "Rainfall",
    avgTemp: "Average temperature",
    water: "Water availability",
    profitableCrops: "Profitable crops",
    droughtCrops: "Drought-resistant crops",
    weatherSelectCity: "Choose a location",
    weatherDisclaimer: "Live weather data (Open-Meteo).",
    current: "Current conditions",
    forecast: "7-day forecast",
    loadingWeather: "Loading weather data…",
    calcCrop: "Crop",
    calcHectares: "Area (hectares)",
    calcCostHa: "Cost / hectare (USD)",
    calcYieldHa: "Yield / hectare (tonnes)",
    calcPrice: "Sale price (USD / tonne)",
    calcTotalCost: "Total cost",
    calcRevenue: "Estimated revenue",
    calcProfit: "Estimated margin",
    calcDisclaimer:
      "Indicative average figures — real prices and yields vary widely by season, region, and input quality.",
    diagUpload: "Upload a photo of the plant",
    diagAnalyze: "Analyze",
    diagPlaceholder: "No photo selected",
    diagDisclaimer:
      "AI visual estimate, not a certified diagnosis. Confirm with an agronomist or local extension service before treating.",
    betaTag: "beta",
  },
  sw: {
    appName: "Agri.AI",
    tagline: "Msaidizi wa kilimo kwa Afrika",
    tabChat: "Msaidizi",
    tabCountries: "Nchi",
    tabWeather: "Hali ya Hewa",
    tabCalc: "Kikokotoo",
    tabDiag: "Uchunguzi",
    chatPlaceholder: "Uliza swali la kilimo…",
    chatSend: "Tuma",
    chatWelcome:
      "Habari. Naweza kukusaidia kuhusu mazao, udongo, ratiba ya kupanda, na magonjwa ya mimea. Unataka kujua nini?",
    chatDisclaimer:
      "Majibu ya jumla — thibitisha na mtaalamu wa kilimo wa eneo lako kabla ya kufanya uamuzi.",
    countriesDisclaimer:
      "Data za jumla kwa kila nchi. Hali ya hewa na udongo hutofautiana sana ndani ya nchi moja — thibitisha kwa eneo lako.",
    soil: "Udongo",
    climate: "Hali ya hewa",
    rainfall: "Mvua",
    avgTemp: "Wastani wa joto",
    water: "Upatikanaji wa maji",
    profitableCrops: "Mazao yenye faida",
    droughtCrops: "Mazao yanayostahimili ukame",
    weatherSelectCity: "Chagua mahali",
    weatherDisclaimer: "Data ya hali ya hewa moja kwa moja (Open-Meteo).",
    current: "Hali ya sasa",
    forecast: "Utabiri wa siku 7",
    loadingWeather: "Inapakia data ya hali ya hewa…",
    calcCrop: "Zao",
    calcHectares: "Eneo (hekta)",
    calcCostHa: "Gharama / hekta (USD)",
    calcYieldHa: "Mazao / hekta (tani)",
    calcPrice: "Bei ya kuuza (USD / tani)",
    calcTotalCost: "Gharama jumla",
    calcRevenue: "Mapato yanayokadiriwa",
    calcProfit: "Faida inayokadiriwa",
    calcDisclaimer:
      "Takwimu za wastani — bei na mazao halisi hutofautiana sana kulingana na msimu, eneo, na ubora wa pembejeo.",
    diagUpload: "Pakia picha ya mmea",
    diagAnalyze: "Changanua",
    diagPlaceholder: "Hakuna picha iliyochaguliwa",
    diagDisclaimer:
      "Makadirio ya kuona kwa AI, si uchunguzi rasmi. Thibitisha na mtaalamu wa kilimo kabla ya matibabu.",
    betaTag: "beta",
  },
  wo: {
    appName: "Agri.AI",
    tagline: "Ndimbalkat mbay ci Afrik",
    tabChat: "Ndimbalkat",
    tabCountries: "Réew yi",
    tabWeather: "Tawat",
    tabCalc: "Xayma",
    tabDiag: "Saytu",
    chatPlaceholder: "Laaj sa laaj ci mbay…",
    chatSend: "Yónnee",
    chatWelcome:
      "Asalaa malekum. Dama lay dimbali ci mbay, suuf, jamono ji ñu jiy, ak jangoro yi gën a am ci jëmm yi. Lan nga bëgg a xam?",
    chatDisclaimer:
      "Tontu yu yokk — wóoral ko ak boroom xam-xam mbay bi nekk ci sa diiwaan laata nga jëf.",
    countriesDisclaimer:
      "Xibaar yu ñu jëfandikoo ci réew yi. Tawat ak suuf dañuy soppiku lool ci biir benn réew — wóoral ci sa diiwaan.",
    soil: "Suuf",
    climate: "Tawat",
    rainfall: "Taw",
    avgTemp: "Tàngaay",
    water: "Ndox",
    profitableCrops: "Mbay yu jariñ",
    droughtCrops: "Mbay yu muñ sereen",
    weatherSelectCity: "Tànn dëkk",
    weatherDisclaimer: "Xibaar tawat yu tar (Open-Meteo).",
    current: "Tawat tey",
    forecast: "Wax ci 7 fan",
    loadingWeather: "Di yebbi xibaar tawat…",
    calcCrop: "Mbay",
    calcHectares: "Toll (hektaar)",
    calcCostHa: "Njëg / hektaar (USD)",
    calcYieldHa: "Mbay / hektaar (ton)",
    calcPrice: "Njëg jaay (USD / ton)",
    calcTotalCost: "Njëg gu mat",
    calcRevenue: "Alal di dugg",
    calcProfit: "Tarey",
    calcDisclaimer:
      "Limu yu jëfandikoo — njëg ak mbay yu dëggu dañuy soppiku ci jamono, diiwaan, ak jumtukaay yi.",
    diagUpload: "Yebbi nataal jëmm bi",
    diagAnalyze: "Saytu",
    diagPlaceholder: "Amul nataal",
    diagDisclaimer:
      "Saytu IA, du dëggal gu wér. Wóoral ak boroom xam-xam mbay laata nga jëf.",
    betaTag: "bëta · wóoral",
  },
  ln: {
    appName: "Agri.AI",
    tagline: "Mosungi ya bilanga na Afrika",
    tabChat: "Mosungi",
    tabCountries: "Mikili",
    tabWeather: "Tango",
    tabCalc: "Motángo",
    tabDiag: "Bokeseni",
    chatPlaceholder: "Tuna motuna na bilanga…",
    chatSend: "Tinda",
    chatWelcome:
      "Mbote. Nakoki kosalisa yo na biloko ya bilanga, mabele, ngonga ya kolona, mpe maladi ya milona. Olingi koyeba nini?",
    chatDisclaimer:
      "Biyano ya jeneraly — kokisa na mosungi ya bilanga ya esika na yo liboso ya kozwa ekateli.",
    countriesDisclaimer:
      "Ba données ya jeneraly na mboka moko moko. Tango mpe mabele ekoki kobongwana mingi na kati ya mboka moko — kokisa na esika na yo.",
    soil: "Mabele",
    climate: "Tango",
    rainfall: "Mbula",
    avgTemp: "Molunge ya katikati",
    water: "Mai",
    profitableCrops: "Biloko ya mbongo",
    droughtCrops: "Biloko oyo eyikaka na molunge makasi",
    weatherSelectCity: "Pona esika",
    weatherDisclaimer: "Ba données ya tango ya sik'oyo (Open-Meteo).",
    current: "Tango ya sik'oyo",
    forecast: "Esakola ya mikolo 7",
    loadingWeather: "Kozwa ba données ya tango…",
    calcCrop: "Elanga",
    calcHectares: "Bonene (hectare)",
    calcCostHa: "Talo / hectare (USD)",
    calcYieldHa: "Mbuma / hectare (tonne)",
    calcPrice: "Talo ya kotekisa (USD / tonne)",
    calcTotalCost: "Talo mobimba",
    calcRevenue: "Mbongo ekomonana",
    calcProfit: "Litomba ekanami",
    calcDisclaimer:
      "Ba motángo ya kati-kati — talo mpe mbuma ya solo ekobongwana mingi na esengo ya saison, esika, mpe kitoko ya biloko.",
    diagUpload: "Tinda fɔtɔ ya elanga",
    diagAnalyze: "Tala malamu",
    diagPlaceholder: "Fɔtɔ ezali te",
    diagDisclaimer:
      "Esakoli ya AI, ezali bokeseni ya solo te. Kokisa na mosungi ya bilanga liboso ya kosala eloko.",
    betaTag: "beta · kokisa",
  },
};

const COUNTRIES = [
  {
    id: "sn",
    name: "Sénégal",
    soil: "Sols sableux ferrugineux (bassin arachidier) ; sols argileux dans la vallée du fleuve Sénégal.",
    climate: "Sahélien au nord, soudano-sahélien au centre-sud. Longue saison sèche (nov–juin).",
    rainfall: "300 mm (nord) à 1200 mm (sud)",
    avgTemp: "24–30 °C, pics > 40 °C à l'intérieur",
    water: "Forte dépendance aux nappes et au fleuve Sénégal ; stress hydrique fréquent au nord.",
    profitableCrops: ["Arachide", "Riz (vallée du fleuve)", "Oignon", "Horticulture (Niayes)"],
    droughtCrops: ["Mil", "Sorgho", "Niébé"],
  },
  {
    id: "cd",
    name: "RD Congo",
    soil: "Sols ferrallitiques tropicaux dans le bassin du Congo ; sols volcaniques fertiles à l'est (Kivu).",
    climate: "Équatorial humide au centre, tropical à saison sèche marquée au sud (Katanga).",
    rainfall: "1500–2000 mm (zone équatoriale), 1000–1200 mm (sud)",
    avgTemp: "24–26 °C (équatorial), 18–22 °C en altitude à l'est",
    water: "Ressources abondantes (2e bassin fluvial mondial), mais irrigation très peu développée.",
    profitableCrops: ["Manioc", "Café", "Cacao", "Palmier à huile", "Banane plantain"],
    droughtCrops: ["Manioc (résilient au stress localisé)"],
  },
  {
    id: "za",
    name: "Afrique du Sud",
    soil: "Très variable : sables du Cap-Occidental, sols fertiles du Highveld, sols pauvres du Karoo.",
    climate: "Méditerranéen au Cap, semi-aride à aride dans l'intérieur, subtropical au KwaZulu-Natal.",
    rainfall: "< 200 mm (Karoo) à > 1000 mm (côte est)",
    avgTemp: "16–22 °C en moyenne, fortes variations selon l'altitude",
    water: "Pays en stress hydrique structurel ; sécheresses récurrentes (ex. Cape Town 2017–2018).",
    profitableCrops: ["Maïs (Free State)", "Vin et fruits (Cap)", "Canne à sucre (KwaZulu-Natal)", "Agrumes"],
    droughtCrops: ["Sorgho", "Variétés de maïs résistantes"],
  },
  {
    id: "ci",
    name: "Côte d'Ivoire",
    soil: "Sols ferrallitiques fertiles au sud (forêt) ; sols ferrugineux en savane au nord.",
    climate: "Équatorial humide au sud, tropical de savane au nord avec saison sèche marquée.",
    rainfall: "1500–2200 mm (sud), 900–1200 mm (nord)",
    avgTemp: "25–28 °C, peu de variation saisonnière au sud",
    water: "Suffisantes au sud ; plus contraintes au nord en fin de saison sèche.",
    profitableCrops: ["Cacao (1er producteur mondial)", "Anacarde (1er producteur mondial)", "Hévéa", "Café"],
    droughtCrops: ["Mil", "Sorgho", "Igname résistante"],
  },
];

const CITIES = [
  { id: "dakar", name: "Dakar (SN, côtier)", lat: 14.6928, lon: -17.4467 },
  { id: "kaolack", name: "Kaolack (SN, intérieur sahélien)", lat: 14.1612, lon: -16.0728 },
  { id: "kinshasa", name: "Kinshasa (RDC, équatorial)", lat: -4.4419, lon: 15.2663 },
  { id: "lubumbashi", name: "Lubumbashi (RDC, savane sud)", lat: -11.6609, lon: 27.4794 },
  { id: "johannesburg", name: "Johannesburg (ZA, Highveld)", lat: -26.2041, lon: 28.0473 },
  { id: "capetown", name: "Cape Town (ZA, méditerranéen)", lat: -33.9249, lon: 18.4241 },
  { id: "abidjan", name: "Abidjan (CI, forêt côtière)", lat: 5.36, lon: -4.0083 },
  { id: "bouake", name: "Bouaké (CI, savane intérieure)", lat: 7.69, lon: -5.03 },
];

const CROPS = {
  Maïs: { yieldHa: 2.5, costHa: 450, price: 220 },
  Manioc: { yieldHa: 10, costHa: 250, price: 90 },
  Arachide: { yieldHa: 1.2, costHa: 300, price: 500 },
  Cacao: { yieldHa: 0.6, costHa: 700, price: 3000 },
  Anacarde: { yieldHa: 0.4, costHa: 300, price: 1200 },
  "Mil / Sorgho": { yieldHa: 0.8, costHa: 150, price: 250 },
  Café: { yieldHa: 0.5, costHa: 400, price: 2200 },
};

const STRATA = {
  chat: "bg-amber-500",
  countries: "bg-orange-600",
  weather: "bg-sky-500",
  calc: "bg-emerald-600",
  diag: "bg-rose-600",
};

/* ---------------------------------------------------------------------- */
/*  Helpers                                                                */
/* ---------------------------------------------------------------------- */

function weatherIcon(code, size = 20) {
  if (code === 0) return <Sun size={size} className="text-amber-400" />;
  if (code <= 3) return <Cloud size={size} className="text-stone-300" />;
  if (code === 45 || code === 48) return <CloudFog size={size} className="text-stone-400" />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return <CloudRain size={size} className="text-sky-400" />;
  if (code >= 95) return <CloudLightning size={size} className="text-violet-400" />;
  return <Cloud size={size} className="text-stone-300" />;
}

const WEEKDAYS_FR = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

async function callClaude(messages) {
  const response = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      model: "claude-sonnet-4-6",
      max_tokens: 1000,
      messages,
    }),
  });
  let data;
  try {
    data = await response.json();
  } catch (e) {
    throw new Error(`Server response not readable (status ${response.status})`);
  }
  if (data.error) {
    throw new Error(data.error.message || "API error");
  }
  if (!Array.isArray(data.content)) {
    throw new Error("Unexpected response shape: " + JSON.stringify(data).slice(0, 300));
  }
  return data.content
    .map((b) => (b.type === "text" ? b.text : ""))
    .filter(Boolean)
    .join("\n");
}

function seedSystemTurns(promptName) {
  return [
    { role: "user", content: buildSystemPrompt(promptName) },
    { role: "assistant", content: "Understood — I'll follow these guidelines for the rest of this conversation." },
  ];
}

function buildSystemPrompt(promptName) {
  const ctx = COUNTRIES.map(
    (c) =>
      `${c.name}: sol=${c.soil} climat=${c.climate} pluies=${c.rainfall} cultures rentables=${c.profitableCrops.join(
        ", "
      )} cultures résistantes à la sécheresse=${c.droughtCrops.join(", ")}`
  ).join("\n");
  return `You are an agricultural advisory assistant specialized in African farming (Senegal, DR Congo, South Africa, Ivory Coast). Respond in ${promptName}, in a practical, concrete way: crop choice, planting/harvest timing, fertilizer and irrigation suggestions, pest and disease identification, productivity strategies. Use this reference context when relevant:\n${ctx}\nBe honest about the limits of general advice: encourage the user to validate with a local agricultural extension agent or cooperative before making investment or treatment decisions. Keep answers concise and actionable, not academic.`;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result.split(",")[1]);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

/* ---------------------------------------------------------------------- */
/*  Small shared UI bits                                                  */
/* ---------------------------------------------------------------------- */

function Disclaimer({ children }) {
  return (
    <div className="flex items-start gap-2 rounded-lg border border-stone-800 bg-stone-900/60 px-3 py-2 text-xs text-stone-400">
      <AlertTriangle size={14} className="mt-0.5 flex-shrink-0 text-amber-500" />
      <span>{children}</span>
    </div>
  );
}

function Field({ label, value, onChange, type = "number", step }) {
  return (
    <label className="flex flex-col gap-1 text-sm text-stone-300">
      {label}
      <input
        type={type}
        step={step}
        value={value}
        onChange={(e) => onChange(type === "number" ? Number(e.target.value) : e.target.value)}
        className="rounded-md border border-stone-700 bg-stone-900 px-3 py-2 font-mono text-stone-100 outline-none focus:border-amber-500"
      />
    </label>
  );
}

/* ---------------------------------------------------------------------- */
/*  Panels                                                                 */
/* ---------------------------------------------------------------------- */

function ChatPanel({ t, promptName }) {
  const [messages, setMessages] = useState([{ role: "assistant", content: t.chatWelcome }]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function send() {
    if (!input.trim() || loading) return;
    const userMsg = { role: "user", content: input.trim() };
    const next = [...messages, userMsg];
    setMessages(next);
    setInput("");
    setLoading(true);
    setError(null);
    try {
      const realTurns = next
        .filter((m, i) => !(i === 0 && m.role === "assistant"))
        .map((m) => ({ role: m.role, content: m.content }));
      const apiMessages = [...seedSystemTurns(promptName), ...realTurns];
      const reply = await callClaude(apiMessages);
      setMessages((cur) => [...cur, { role: "assistant", content: reply || "…" }]);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Disclaimer>{t.chatDisclaimer}</Disclaimer>
      <div className="flex h-96 flex-col gap-3 overflow-y-auto rounded-lg border border-stone-800 bg-stone-950 p-4">
        {messages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-lg px-3 py-2 text-sm whitespace-pre-wrap ${
              m.role === "user"
                ? "self-end bg-amber-500 text-stone-950"
                : "self-start bg-stone-800 text-stone-100"
            }`}
          >
            {m.content}
          </div>
        ))}
        {loading && (
          <div className="flex items-center gap-2 self-start text-stone-400 text-sm">
            <Loader2 size={14} className="animate-spin" /> …
          </div>
        )}
        {error && <div className="text-rose-400 text-xs">{error}</div>}
      </div>
      <div className="flex gap-2">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && send()}
          placeholder={t.chatPlaceholder}
          className="flex-1 rounded-md border border-stone-700 bg-stone-900 px-3 py-2 text-stone-100 outline-none focus:border-amber-500"
        />
        <button
          onClick={send}
          disabled={loading}
          className="flex items-center gap-2 rounded-md bg-amber-500 px-4 py-2 font-medium text-stone-950 hover:bg-amber-400 disabled:opacity-50"
        >
          <Send size={16} /> {t.chatSend}
        </button>
      </div>
    </div>
  );
}

function CountriesPanel({ t }) {
  const [selected, setSelected] = useState(COUNTRIES[0].id);
  const c = COUNTRIES.find((x) => x.id === selected);
  return (
    <div className="flex flex-col gap-3">
      <Disclaimer>{t.countriesDisclaimer}</Disclaimer>
      <div className="flex flex-wrap gap-2">
        {COUNTRIES.map((country) => (
          <button
            key={country.id}
            onClick={() => setSelected(country.id)}
            className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
              selected === country.id
                ? "bg-orange-600 text-stone-950"
                : "bg-stone-900 text-stone-300 hover:bg-stone-800"
            }`}
          >
            {country.name}
          </button>
        ))}
      </div>
      <div className="grid gap-3 rounded-lg border border-stone-800 bg-stone-900 p-5 sm:grid-cols-2">
        <Detail label={t.soil} value={c.soil} />
        <Detail label={t.climate} value={c.climate} />
        <Detail label={t.rainfall} value={c.rainfall} mono />
        <Detail label={t.avgTemp} value={c.avgTemp} mono />
        <Detail label={t.water} value={c.water} />
        <div className="sm:col-span-2 grid gap-3 sm:grid-cols-2">
          <TagBlock label={t.profitableCrops} tags={c.profitableCrops} color="bg-emerald-700" />
          <TagBlock label={t.droughtCrops} tags={c.droughtCrops} color="bg-orange-700" />
        </div>
      </div>
    </div>
  );
}

function Detail({ label, value, mono }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-stone-500">{label}</div>
      <div className={`text-stone-200 ${mono ? "font-mono text-sm" : "text-sm"}`}>{value}</div>
    </div>
  );
}

function TagBlock({ label, tags, color }) {
  return (
    <div>
      <div className="mb-1.5 text-xs uppercase tracking-wide text-stone-500">{label}</div>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span key={tag} className={`rounded-md px-2 py-1 text-xs text-stone-100 ${color}`}>
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}

function WeatherPanel({ t }) {
  const [cityId, setCityId] = useState(CITIES[0].id);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function load(id) {
    setLoading(true);
    setError(null);
    const city = CITIES.find((c) => c.id === id);
    try {
      const url = `https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,precipitation,weather_code,wind_speed_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,precipitation_probability_max,weather_code&timezone=auto&forecast_days=7`;
      const res = await fetch(url);
      const json = await res.json();
      setData(json);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  React.useEffect(() => {
    load(cityId);
    // eslint-disable-next-line
  }, [cityId]);

  return (
    <div className="flex flex-col gap-3">
      <Disclaimer>{t.weatherDisclaimer}</Disclaimer>
      <select
        value={cityId}
        onChange={(e) => setCityId(e.target.value)}
        className="rounded-md border border-stone-700 bg-stone-900 px-3 py-2 text-stone-100 outline-none focus:border-sky-500"
      >
        {CITIES.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      {loading && (
        <div className="flex items-center gap-2 text-stone-400 text-sm">
          <Loader2 size={14} className="animate-spin" /> {t.loadingWeather}
        </div>
      )}
      {error && <div className="text-rose-400 text-xs">{error}</div>}

      {data && !loading && (
        <>
          <div className="rounded-lg border border-stone-800 bg-stone-900 p-5">
            <div className="mb-2 text-xs uppercase tracking-wide text-stone-500">{t.current}</div>
            <div className="flex items-center gap-4">
              {weatherIcon(data.current.weather_code, 36)}
              <div className="font-mono text-3xl text-stone-100">
                {Math.round(data.current.temperature_2m)}°C
              </div>
              <div className="flex flex-col gap-1 text-xs text-stone-400">
                <span className="flex items-center gap-1">
                  <Droplets size={12} /> {data.current.relative_humidity_2m}% humidité
                </span>
                <span className="flex items-center gap-1">
                  <CloudRain size={12} /> {data.current.precipitation} mm
                </span>
              </div>
            </div>
          </div>

          <div>
            <div className="mb-2 text-xs uppercase tracking-wide text-stone-500">{t.forecast}</div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-7">
              {data.daily.time.map((date, i) => (
                <div
                  key={date}
                  className="flex flex-col items-center gap-1 rounded-lg border border-stone-800 bg-stone-900 p-2"
                >
                  <span className="text-xs text-stone-400">
                    {WEEKDAYS_FR[new Date(date).getDay()]}
                  </span>
                  {weatherIcon(data.daily.weather_code[i], 18)}
                  <span className="font-mono text-xs text-stone-100">
                    {Math.round(data.daily.temperature_2m_max[i])}° / {Math.round(data.daily.temperature_2m_min[i])}°
                  </span>
                  <span className="font-mono text-xs text-sky-400">
                    {data.daily.precipitation_probability_max[i]}%
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}

function CalculatorPanel({ t }) {
  const [crop, setCrop] = useState(Object.keys(CROPS)[0]);
  const [hectares, setHectares] = useState(1);
  const defaults = CROPS[crop];
  const [costHa, setCostHa] = useState(defaults.costHa);
  const [yieldHa, setYieldHa] = useState(defaults.yieldHa);
  const [price, setPrice] = useState(defaults.price);

  function selectCrop(name) {
    setCrop(name);
    setCostHa(CROPS[name].costHa);
    setYieldHa(CROPS[name].yieldHa);
    setPrice(CROPS[name].price);
  }

  const totalCost = hectares * costHa;
  const revenue = hectares * yieldHa * price;
  const profit = revenue - totalCost;

  return (
    <div className="flex flex-col gap-4">
      <Disclaimer>{t.calcDisclaimer}</Disclaimer>
      <label className="flex flex-col gap-1 text-sm text-stone-300">
        {t.calcCrop}
        <select
          value={crop}
          onChange={(e) => selectCrop(e.target.value)}
          className="rounded-md border border-stone-700 bg-stone-900 px-3 py-2 text-stone-100 outline-none focus:border-emerald-500"
        >
          {Object.keys(CROPS).map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <div className="grid gap-3 sm:grid-cols-2">
        <Field label={t.calcHectares} value={hectares} onChange={setHectares} step="0.1" />
        <Field label={t.calcCostHa} value={costHa} onChange={setCostHa} />
        <Field label={t.calcYieldHa} value={yieldHa} onChange={setYieldHa} step="0.1" />
        <Field label={t.calcPrice} value={price} onChange={setPrice} />
      </div>

      <div className="grid gap-3 rounded-lg border border-stone-800 bg-stone-900 p-5 sm:grid-cols-3">
        <Result label={t.calcTotalCost} value={totalCost} color="text-rose-400" />
        <Result label={t.calcRevenue} value={revenue} color="text-sky-400" />
        <Result label={t.calcProfit} value={profit} color="text-emerald-400" />
      </div>
    </div>
  );
}

function Result({ label, value, color }) {
  return (
    <div>
      <div className="text-xs uppercase tracking-wide text-stone-500">{label}</div>
      <div className={`font-mono text-xl ${color}`}>
        ${value.toLocaleString(undefined, { maximumFractionDigits: 0 })}
      </div>
    </div>
  );
}

function DiagnosisPanel({ t, promptName }) {
  const [preview, setPreview] = useState(null);
  const [base64, setBase64] = useState(null);
  const [mediaType, setMediaType] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const inputRef = useRef(null);

  async function handleFile(e) {
    const file = e.target.files[0];
    if (!file) return;
    setResult(null);
    setError(null);
    setPreview(URL.createObjectURL(file));
    setMediaType(file.type);
    const b64 = await fileToBase64(file);
    setBase64(b64);
  }

  async function analyze() {
    if (!base64) return;
    setLoading(true);
    setError(null);
    try {
      const messages = [
        ...seedSystemTurns(promptName),
        {
          role: "user",
          content: [
            { type: "image", source: { type: "base64", media_type: mediaType, data: base64 } },
            {
              type: "text",
              text: "Examine this crop/plant photo. Identify likely disease, pest, or nutrient deficiency signs, and suggest practical next steps for a smallholder farmer.",
            },
          ],
        },
      ];
      const reply = await callClaude(messages);
      setResult(reply);
    } catch (e) {
      setError(String(e));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex flex-col gap-3">
      <Disclaimer>{t.diagDisclaimer}</Disclaimer>
      <div
        onClick={() => inputRef.current.click()}
        className="flex cursor-pointer flex-col items-center justify-center gap-2 rounded-lg border-2 border-dashed border-stone-700 bg-stone-900 p-8 text-stone-400 hover:border-rose-500"
      >
        {preview ? (
          <img src={preview} alt="preview" className="max-h-48 rounded-md object-contain" />
        ) : (
          <>
            <Camera size={28} />
            <span className="text-sm">{t.diagUpload}</span>
          </>
        )}
        <input ref={inputRef} type="file" accept="image/*" onChange={handleFile} className="hidden" />
      </div>

      <button
        onClick={analyze}
        disabled={!base64 || loading}
        className="flex items-center justify-center gap-2 rounded-md bg-rose-600 px-4 py-2 font-medium text-stone-50 hover:bg-rose-500 disabled:opacity-40"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <ImageIcon size={16} />} {t.diagAnalyze}
      </button>

      {error && <div className="text-rose-400 text-xs">{error}</div>}
      {result && (
        <div className="whitespace-pre-wrap rounded-lg border border-stone-800 bg-stone-950 p-4 text-sm text-stone-100">
          {result}
        </div>
      )}
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  App shell                                                              */
/* ---------------------------------------------------------------------- */

export default function App() {
  const [lang, setLang] = useState("fr");
  const [tab, setTab] = useState("chat");
  const t = T[lang];
  const promptName = LANGS.find((l) => l.code === lang).promptName;

  const TABS = [
    { id: "chat", label: t.tabChat, icon: MessageCircle, color: STRATA.chat },
    { id: "countries", label: t.tabCountries, icon: Globe2, color: STRATA.countries },
    { id: "weather", label: t.tabWeather, icon: CloudRain, color: STRATA.weather },
    { id: "calc", label: t.tabCalc, icon: Calculator, color: STRATA.calc },
    { id: "diag", label: t.tabDiag, icon: Sprout, color: STRATA.diag },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <header className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Wheat className="text-amber-400" size={26} />
            <div>
              <div className="font-bold tracking-tight text-lg leading-tight">{t.appName}</div>
              <div className="text-xs text-stone-500">{t.tagline}</div>
            </div>
          </div>
          <select
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            className="rounded-md border border-stone-700 bg-stone-900 px-2 py-1.5 text-sm text-stone-100 outline-none focus:border-amber-500"
          >
            {LANGS.map((l) => (
              <option key={l.code} value={l.code}>
                {l.label} {l.beta ? `(${t.betaTag})` : ""}
              </option>
            ))}
          </select>
        </header>

        {/* signature strata band — each segment is the data layer behind a tab */}
        <div className="mb-4 flex h-1.5 overflow-hidden rounded-full">
          {TABS.map((tb) => (
            <div key={tb.id} className={`flex-1 ${tb.color} opacity-80`} />
          ))}
        </div>

        <nav className="mb-5 flex gap-1.5 overflow-x-auto pb-1">
          {TABS.map((tb) => {
            const Icon = tb.icon;
            const active = tab === tb.id;
            return (
              <button
                key={tb.id}
                onClick={() => setTab(tb.id)}
                className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-2 text-sm font-medium transition ${
                  active ? `${tb.color} text-stone-950` : "bg-stone-900 text-stone-400 hover:bg-stone-800"
                }`}
              >
                <Icon size={15} /> {tb.label}
              </button>
            );
          })}
        </nav>

        <main>
          {tab === "chat" && <ChatPanel t={t} promptName={promptName} />}
          {tab === "countries" && <CountriesPanel t={t} />}
          {tab === "weather" && <WeatherPanel t={t} />}
          {tab === "calc" && <CalculatorPanel t={t} />}
          {tab === "diag" && <DiagnosisPanel t={t} promptName={promptName} />}
        </main>
      </div>
    </div>
  );
}