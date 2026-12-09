// FY26 EOY Scenarios driver theme: Tin mining & smelting (miners and custom smelters selling refined tin priced off the LME,
// with concentrate purchases, toll smelting, by-products, warehousing and property - Straits Trading / MSC-style planning).
// SGD reporting with MYR operations and USD-priced metal. Reusable for any tin or base-metal smelter. Loaded before the page script.
// drivers: names / hints / slider ranges (%, rate in bp); lines: weights [volume, materials, metal price, inflation]
// page hooks (fy_theme_ccy.js): ccy, restate, method, factorNames, ne (+neNotes), rate, tour, text, scenarioNames.
window.FY26THEME={
 key:"tinsmelting",
 ccy:"SGD",
 restate:1,               // cube amounts shown in SGD as booked (no conversion)
 drivers:{
  vol:   {n:"Refined tin output and concentrate intake (tonnes)", label:"Tin volume", min:-25, max:15, step:0.5,
         hint:"Tonnes of refined tin sold and concentrate smelted against the 6+6: mine output, third-party concentrate intake for toll smelting and furnace availability. Moves revenue in full and the volume-linked share of concentrates, labour and energy."},
  mat:   {n:"Concentrate purchase terms and treatment charges", label:"Concentrate terms", min:-10, max:15, step:0.5,
         hint:"Cost of concentrates and tin-bearing materials beyond the metal price: treatment and refining charges, grade and penalty elements, freight. Applies to direct materials (51010); tight concentrate supply pushes it up."},
  crude: {n:"LME tin price (USD per tonne)", label:"LME tin price", min:-30, max:30, step:1,
         hint:"Moves revenue in full, because refined tin is priced off the LME. Passes 0.90 into concentrate cost, because purchased concentrates are priced off the same LME tin price; the 10% left is the margin a smelter keeps or loses on a price move. LME tin fell from a June average of about USD 53,000 to about USD 41,000-46,000 a tonne in November 2026."},
  infl:  {n:"Energy, labour and overhead inflation", label:"Energy & labour", min:0, max:8, step:0.1,
         hint:"Incremental Q4 inflation above plan on furnace energy (coal, natural gas, electricity), smelter and mine labour, maintenance and spares, and other overhead."},
  fx:    {n:"USD and MYR vs SGD", label:"FX vs SGD", min:-10, max:10, step:0.5,
         hint:"Move of the US dollar (metal pricing) and the ringgit (Malaysian mining and smelting costs) against SGD; applies to the foreign share set in Model factors. Positive = they strengthen, which raises revenue and cost when translated into SGD."},
  rate:  {n:"Interest rates (SORA and Malaysian OPR)", label:"Interest rates", min:-100, max:150, step:25,
         hint:"Scales finance costs by the repricing share of borrowings. 3-month compounded SORA was about 1.35% in mid-November 2026 and Bank Negara held the OPR at 2.75% on 5 November 2026; the base rate used is a blend of the two."}},
 lines:{"41000":[1,0,1,0], "49000":[1,0,1,0],
        "51010":[1,1,.9,0], "52010":[.5,0,0,1], "53010":[.7,0,0,1], "59010":[0,0,0,0],
        "61000":[0,0,0,1], "62000":[0,0,0,1], "63000":[.2,0,0,1], "64000":[0,0,0,1],
        "65000":[.4,.2,0,.8], "66000":[0,0,0,1], "66500":[0,0,0,1], "67000":[.2,0,0,1],
        "67500":[0,0,0,1], "69000":[.1,0,0,1], "79999":[0,0,0,0], "85999":[0,0,0,0]},
 factorNames:["Volume share","Concentrate share","Tin price pass-through","Inflation share"],
 ne:{rev:0.85,cogs:0.80,opex:0.55,fin:0.40},
 neNotes:{rev:"tin sold at LME (USD) prices by the Malaysian business, estimate",cogs:"concentrates in USD, energy and labour in MYR, estimate",opex:"Malaysian operations, estimate",fin:"part of borrowings in MYR, estimate"},
 rate:{flt:0.65,base:0.0205},
 scenarios:{
  Mild:{vol:-.03, mat:.02, crude:-.05, infl:.004, fx:-.01, rate:0,
        note:"Tin 5% lower than the 6+6 and a little less concentrate available; energy costs edge up."},
  Central:{vol:-.05, mat:.03, crude:-.12, infl:.008, fx:-.02, rate:0,
        note:"Mid-point of the outlook: LME tin settles about 12% below the plan after the November sell-off, concentrate terms tighten as Myanmar and Indonesian supply stays muted, and USD weakens 2% against SGD."},
  Severe:{vol:-.15, mat:.05, crude:-.25, infl:.012, fx:-.04, rate:0,
        note:"Demand from electronics and data centres weakens further: tin 25% below plan, lower smelter throughput and higher treatment terms on scarce concentrate."},
  Stagflation:{vol:-.10, mat:.06, crude:-.10, infl:.03, fx:-.02, rate:.005,
        note:"Weak volumes with energy and labour inflation at 3%, tin 10% lower and rates 50bp higher (an OPR rise in 2027 is possible)."}},
 scenarioNames:{Mild:"Softer tin", Severe:"Tin price slump"},
 text:{"Volume share":"Volume share","Material share":"Concentrate share","Crude pass-through":"Tin price pass-through",
       "Share of this line that moves with volume":"Share of this line that moves with tonnes produced and sold",
       "Share of a crude move that reaches this line":"Share of an LME tin price move that reaches this line",
       "Share of this line that is material spend":"Share of this line that is concentrate and tin-bearing material",
       "ID10 + MY10 over the GSE total":"foreign (USD / MYR) share of the business, estimate","measured from the cube":"estimate","assumed same as opex":"part of borrowings in MYR"},
 tour:{
  2:"Every assumption behind the scenario, on the left: tin volume, concentrate terms, the LME tin price, energy and labour inflation, USD and MYR against SGD, and interest rates. Each has a <b>switch</b> — turn assumptions off to see what the tin price alone, or price plus volume, does to profit.<br><br>Dragging a slider adjusts the scenario you are on — its pill gets an orange dot and the note lists what changed.",
  7:"Everything so far has been <b>how big the shock is</b> — tin down 12%, volume down 5%. The other half is <b>how much of each line the shock reaches</b>, and that half is a planning estimate rather than cube data. Those are the factors, and they live in here.",
  8:"One row per posting line, four things you can change.<br><br><b>Volume share</b> — revenue 1.0; concentrates 1.0; labour 0.5 and energy and overhead 0.7, because a smelter carries fixed crews and furnace costs.<br><br><b>Concentrate share</b> — direct materials 1.0.<br><br><b>Tin price pass-through</b> — revenue 1.0 and concentrates 0.9: purchased concentrate is priced off the same LME price, so only about a tenth of a price move stays with the smelter. Raise it for a miner selling its own ore.<br><br><b>Inflation share</b> — labour, energy, maintenance and overhead 1.0.",
  9:"<b>Foreign shares</b> — about 85% of revenue is tin priced in USD and 80% of cost of sales sits in USD concentrates and MYR operations. These are estimates, so change them to the actual mix.<br><br><b>Repricing share and base rate</b> — 65% of borrowings reprice against a blend of SORA (1.35%) and the Malaysian OPR (2.75%). <b>Marginal tax rate</b> — applied to the change in profit, as booked in the 6+6."},
 method:
  "<b>Base ties to the cube.</b> Every subtotal is derived from the posting lines and profit is checked against account 99999 each time the page opens.<br><br>"+
  "<b>Planning logic.</b> A tin smelter and miner sells refined tin at LME-linked prices and buys most of its concentrate at prices linked to the same benchmark, so the <b>LME tin price</b> moves revenue in full and concentrate cost by 0.9; the margin is the treatment charge, premiums and own-mine output. <b>Tin volume</b> moves revenue and concentrates in full, labour (0.5) and energy and overhead (0.7) partly. <b>Concentrate terms</b> apply to direct materials. <b>Energy and labour inflation</b> applies to labour, energy, maintenance and overhead.<br><br>"+
  "<b>Currency.</b> Amounts are shown in SGD as booked; no conversion is applied. The FX driver moves the USD and MYR share of each line (positive = they strengthen against SGD).<br><br>"+
  "<b>Finance costs.</b> 65% of borrowings reprice against a blend of SORA (about 1.35%, mid-November 2026) and Bank Negara's OPR (2.75%, held on 5 November 2026).<br><br>"+
  "<b>Not modelled:</b> inventory revaluation and hedging results on the tin price, property and warehousing income separately from tin, mine development spend and changes in concentrate supply contracts."
};
