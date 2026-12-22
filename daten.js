// Zentrale Daten der Seite. Werte hier ändern, sie gelten auf allen Seiten.

// Kosten: [Investition €/kW: günstig, mittel, teuer], Betrieb fix €/kW und Jahr, Betrieb variabel €/kWh (Fraunhofer ISE 2024)
const K={on:[[1300,1600,1900],32,.007],off:[[2200,2800,3400],39,.008],pv:[[700,800,900],13.3,0],roof:[[900,1250,1600],21.5,0],agri:[[900,1300,1700],15,0],gas:[[900,1100,1300],20,.005]};

// Regionen: [Name, Volllaststunden Wind an Land, Volllaststunden Solar] – Schätzwerte
const REG=[["Deutschland (Durchschnitt)",2300,1000],["Baden-Württemberg",1900,1100],["Bayern",1900,1100],["Berlin",2000,980],["Brandenburg",2200,1000],["Bremen",2500,930],["Hamburg",2400,920],["Hessen",2000,1000],["Mecklenburg-Vorpommern",2500,980],["Niedersachsen",2500,940],["Nordrhein-Westfalen",2100,950],["Rheinland-Pfalz",2100,1040],["Saarland",2000,1050],["Sachsen",2100,1010],["Sachsen-Anhalt",2200,1000],["Schleswig-Holstein",2900,950],["Thüringen",2100,990],["Dänemark",3000,980],["Niederlande",2600,960],["Belgien",2300,970],["Luxemburg",2000,990],["Frankreich",2200,1150],["Schweiz",1700,1150],["Österreich",2200,1080],["Tschechien",2000,1020],["Polen",2300,990]];

const BL={"Baden-Württemberg":[35750,1.8,70],"Bayern":[70550,1.8,85],"Berlin":[890,.5,13],"Brandenburg":[29650,2.2,17],"Bremen":[420,.5,5],"Hamburg":[755,.5,12],"Hessen":[21120,2.2,36],"Mecklenburg-Vorpommern":[23290,2.1,7],"Niedersachsen":[47710,2.2,55],"Nordrhein-Westfalen":[34110,1.8,130],"Rheinland-Pfalz":[19860,2.2,27],"Saarland":[2570,1.8,8],"Sachsen":[18450,2,20],"Sachsen-Anhalt":[20460,2.2,16],"Schleswig-Holstein":[15800,2,15],"Thüringen":[16200,2.2,12]};
const LAND={"Deutschland (Durchschnitt)":75,"Dänemark":100,"Niederlande":40,"Belgien":25,"Luxemburg":20,"Frankreich":70,"Schweiz":10,"Österreich":45,"Tschechien":25,"Polen":60};
const CITY=["Berlin","Bremen","Hamburg"];
const SEA=["Deutschland (Durchschnitt)","Mecklenburg-Vorpommern","Niedersachsen","Schleswig-Holstein","Dänemark","Niederlande","Belgien","Frankreich","Polen"];

// Monatsprofile Wind und Solar (Schätzung)
const WM=[12,11,10,8,6.5,6,6,6,7,8.5,9,10], PM=[2.5,4.5,8.5,11.5,13,13.5,13,11.5,9.5,6.5,3.5,2.5];

// Alle Annahmen für die Methodikseite: [Thema, Annahme, Quelle, Status]
const ANNAHMEN=[
["Fläche","Windpark an Land 24 m²/kW","Fraunhofer IEE 2022, zitiert in Bundestag WD 5-035/26","belegt"],
["Fläche","Windpark auf See 100 m²/kW","Stellungnahme im Lobbyregister des Bundestags","schwache Quelle"],
["Fläche","Solarpark ca. 10 m²/kWp","Umweltbundesamt","belegt"],
["Fläche","Agri-PV 14 m²/kWp, Gas 0,2 m²/kW","–","Schätzung"],
["Fläche","Größenfaktoren und Umspannwerk","–","Schätzung"],
["Kosten","Investition und Betrieb je Technologie","Fraunhofer ISE, Juli 2024","belegt"],
["Kosten","Gas 38 €/MWh, CO₂ 80 €/t","Fraunhofer ISE, Juli 2024","belegt, Preise ändern sich"],
["Kosten","Solar mit Batterie: Aufschlag 3 ct/kWh","aus ISE-Spannen abgeleitet","Schätzung"],
["Ertrag","Volllaststunden je Region, Monatsprofile","–","Schätzung"],
["Ertrag","Gas 4.000 Volllaststunden","–","Schätzung"],
["Ausbau","Flächenziele Wind 2032 je Bundesland","Windflächenbedarfsgesetz","noch zu prüfen"],
["Ausbau","Strombedarf, Grenzen Nachbarländer, Stadtstaaten","–","Schätzung"],
["CO₂","Wind 11/12, PV 48, Gas 490 g/kWh","IPCC 2014","noch zu prüfen"],
["Haushalte","3.400 kWh pro Jahr","Anbieterseite mit Verweis auf Destatis","Sekundärquelle"],
["Netz","Bewertung der Netzdienlichkeit","–","eigene Einordnung"]
];
