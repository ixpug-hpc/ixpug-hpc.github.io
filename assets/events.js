/*
  Shared event data and rendering for the home page and the events page.
  To add an event, add an object to EVENTS (newest first).
  Fields: year, date, title, place (optional), type, url (optional), note (optional), upcoming (true = "Coming up").
  type is one of: "Workshop", "BoF", "Annual meeting", "Users group", "Webinar".
  Links to the old ixpug.org are routed through the Internet Archive automatically (see link()).
*/
var EVENTS = [
 {
  "year": 2027,
  "upcoming": true,
  "date": "February 17–19, 2027",
  "title": "IXPUG Workshop at HPC Asia 2027",
  "place": "Yonsei University, Seoul, South Korea",
  "type": "Workshop",
  "url": "/hpcasia27/",
  "note": "Workshop day to be announced."
 },
 {
  "year": 2027,
  "upcoming": true,
  "date": "June 11, 2027",
  "title": "Seventh Workshop on Communication, I/O, and Storage at Scale on Next-Generation Platforms (ISC 2027)",
  "place": "In person at ISC 2027, Hamburg, Germany",
  "type": "Workshop",
  "url": "/isc27/",
  "note": "Submissions close March 13, 2027 (AoE)."
 },
 {
  "year": 2026,
  "date": "November 2026",
  "title": "SC26 IXPUG BoF: Navigating Complexity: Achieving Performance Portability in the Evolving Landscape of Heterogeneous HPC Systems",
  "place": "SC26, Chicago, USA",
  "type": "BoF",
  "url": "https://web.archive.org/web/2/https://www.ixpug.org/events/sc26-ixpug-bof"
 },
 {
  "year": 2026,
  "date": "June 26, 2026",
  "title": "ISC 2026 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/isc26-ixpug-workshop/"
 },
 {
  "year": 2026,
  "date": "January 26, 2026",
  "title": "IXPUG Workshop at HPC Asia 2026",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2026/"
 },
 {
  "year": 2025,
  "date": "Wednesday, November 19, 2025",
  "title": "SC25 IXPUG BoF",
  "type": "BoF",
  "url": "/events/sc25-bof/"
 },
 {
  "year": 2025,
  "date": "June 13, 2025",
  "title": "ISC 2025 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/isc25-ixpug-workshop/"
 },
 {
  "year": 2025,
  "date": "June 11, 2025",
  "title": "IXPUG PVC Users Group at ISC 2025",
  "type": "Users group",
  "url": "/events/isc2025-meeting/"
 },
 {
  "year": 2025,
  "date": "April 15, 2025",
  "title": "IXPUG Annual Conference 2025",
  "type": "Annual meeting",
  "url": "/events/ixpug-2025/"
 },
 {
  "year": 2025,
  "date": "February 19, 2025",
  "title": "IXPUG Workshop at HPC Asia 2025",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2025/"
 },
 {
  "year": 2024,
  "date": "November 19, 2024",
  "title": "IXPUG PVC Users Group at SC24",
  "type": "Users group",
  "url": "/events/sc24-meeting/"
 },
 {
  "year": 2024,
  "date": "November 18, 2024",
  "title": "SC24 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/sc24-workshop/"
 },
 {
  "year": 2024,
  "date": "May 16, 2024",
  "title": "ISC 2024 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/isc24-ixpug-workshop/"
 },
 {
  "year": 2024,
  "date": "May 15, 2024",
  "title": "IXPUG PVC Users Group at ISC 2024",
  "type": "Users group",
  "url": "/events/isc2024-meeting/"
 },
 {
  "year": 2024,
  "date": "April 25, 2024",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#ixpug-webinar-25-april-2024"
 },
 {
  "year": 2024,
  "date": "January 25, 2024",
  "title": "IXPUG Workshop at HPC Asia 2024",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2024/"
 },
 {
  "year": 2023,
  "date": "November 13, 2023",
  "title": "IXPUG PVC Users Group at SC23",
  "type": "Users group",
  "url": "/events/sc23-meeting/"
 },
 {
  "year": 2023,
  "date": "Wednesday, November 15, 2023",
  "title": "SC23 IXPUG BoF",
  "type": "BoF",
  "url": "/events/sc23-bof/"
 },
 {
  "year": 2023,
  "date": "September 21-22, 2023",
  "title": "IXPUG Annual Conference",
  "type": "Annual meeting",
  "url": "/events/ixpug-2023/"
 },
 {
  "year": 2023,
  "date": "August 10, 2023",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#ixpug-webinar-10-aug-2023"
 },
 {
  "year": 2023,
  "date": "May 25, 2023",
  "title": "ISC 2023 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/isc23-ixpug-workshop/"
 },
 {
  "year": 2023,
  "date": "February 27, 2023",
  "title": "IXPUG Workshop at HPC Asia 2023",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2023/"
 },
 {
  "year": 2022,
  "date": "November 15, 2022",
  "title": "SC22 IXPUG BoF",
  "type": "BoF",
  "url": "/events/SC22-BOF/"
 },
 {
  "year": 2022,
  "date": "September 28-30, 2022",
  "title": "IXPUG Annual Conference 2022",
  "type": "Annual meeting",
  "url": "/events/ixpug-2022/"
 },
 {
  "year": 2022,
  "date": "June 02, 2022",
  "title": "ISC 2022 IXPUG Workshop",
  "type": "Workshop",
  "url": "/events/isc22-ixpug-workshop/"
 },
 {
  "year": 2022,
  "date": "April 28, 2022",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#apr_28_2022"
 },
 {
  "year": 2022,
  "date": "March 10, 2022",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#mar_10_2022"
 },
 {
  "year": 2022,
  "date": "January 14, 2022",
  "title": "IXPUG Workshop at HPC Asia 2022",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2022/"
 },
 {
  "year": 2021,
  "date": "December 9, 2021",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#dec_09_2021"
 },
 {
  "year": 2021,
  "date": "November 17, 2021",
  "title": "IXPUG BoF at SC21",
  "type": "BoF",
  "url": "/events/sc21/"
 },
 {
  "year": 2021,
  "date": "November 14, 2021",
  "title": "oneAPI Developer Summit at SC",
  "type": "Workshop",
  "url": "https://www.oneapi.io/event-sessions/oneapi-developer-summit-2021-ixpug-panel/"
 },
 {
  "year": 2021,
  "date": "October 19-21, 2021",
  "title": "IXPUG Annual Conference 2021",
  "type": "Annual meeting",
  "url": "/events/ixpug-2021/"
 },
 {
  "year": 2021,
  "date": "August 12, 2021",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#aug_12_2021"
 },
 {
  "year": 2021,
  "date": "June 21, 2021",
  "title": "IXPUG Mid-Year Workshop 2021",
  "type": "Workshop",
  "url": "/events/ixpug-isc-2021/"
 },
 {
  "year": 2021,
  "date": "April 22, 2021",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#apr_22_2021"
 },
 {
  "year": 2021,
  "date": "March 11, 2021",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#mar_11_2021"
 },
 {
  "year": 2021,
  "date": "February 18, 2021",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#feb_18_2021"
 },
 {
  "year": 2021,
  "date": "January 22, 2021",
  "title": "IXPUG Workshop at HPC Asia 2021",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2021/"
 },
 {
  "year": 2020,
  "date": "November 19, 2020",
  "title": "IXPUG at SC 2020",
  "type": "Workshop",
  "url": "/events/sc20/"
 },
 {
  "year": 2020,
  "date": "October 13-16, 2020",
  "title": "IXPUG Annual Fall Conference",
  "type": "Annual meeting",
  "url": "/events/ixpug-2020/"
 },
 {
  "year": 2020,
  "date": "July 1, 2020",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#july_1_2020"
 },
 {
  "year": 2020,
  "date": "February 20, 2020",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#feb_20_2020"
 },
 {
  "year": 2020,
  "date": "January 17, 2020",
  "title": "IXPUG Workshop at HPC Asia 2020",
  "type": "Workshop",
  "url": "/events/ixpug-hpc-asia-2020/"
 },
 {
  "year": 2019,
  "date": "November 20, 2019",
  "title": "IXPUG BoF at SC19",
  "type": "BoF"
 },
 {
  "year": 2019,
  "date": "November 14, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#nov_14_2019"
 },
 {
  "year": 2019,
  "date": "October 10, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#oct_10_2019"
 },
 {
  "year": 2019,
  "date": "September 24–27, 2019",
  "title": "IXPUG Annual Conference 2019",
  "type": "Annual meeting",
  "url": "/events/ixpug-annualconf-2019/"
 },
 {
  "year": 2019,
  "date": "September 12, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#sep_12_2019"
 },
 {
  "year": 2019,
  "date": "July 11, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#jul_11_2019"
 },
 {
  "year": 2019,
  "date": "June 20, 2019",
  "title": "ISC19 IXPUG Workshop",
  "type": "Workshop"
 },
 {
  "year": 2019,
  "date": "May 28–30, 2019",
  "title": "IXPUG In Situ Analysis Hackathon",
  "type": "Workshop"
 },
 {
  "year": 2019,
  "date": "May 09, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#may_09_2019"
 },
 {
  "year": 2019,
  "date": "April 11, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#april_11_2019"
 },
 {
  "year": 2019,
  "date": "March 14, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#march_14_2019"
 },
 {
  "year": 2019,
  "date": "February 14, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#february_14_2019"
 },
 {
  "year": 2019,
  "date": "",
  "title": "IXPUG Workshop at HPC Asia Conference",
  "type": "Workshop"
 },
 {
  "year": 2019,
  "date": "January 10, 2019",
  "title": "IXPUG Webinar",
  "type": "Webinar",
  "url": "/webinar-series/#january_10_2019"
 },
 {
  "year": 2018,
  "date": "November 15, 2018",
  "title": "IXPUG BoF at SC18",
  "type": "BoF"
 },
 {
  "year": 2018,
  "date": "October 11, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#october_11_2018"
 },
 {
  "year": 2018,
  "date": "September 25-28, 2018",
  "title": "IXPUG Annual Fall Conference",
  "type": "Annual meeting",
  "url": "/events/ixpug-fallconf-2018/"
 },
 {
  "year": 2018,
  "date": "August 9, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#august_09_2018"
 },
 {
  "year": 2018,
  "date": "Jul 10-12, 2018",
  "title": "IXPUG Software-Defined Visualization Workshop",
  "type": "Workshop"
 },
 {
  "year": 2018,
  "date": "June 28, 2018",
  "title": "IXPUG Workshop at ISC",
  "type": "Workshop"
 },
 {
  "year": 2018,
  "date": "Jun 14, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#june_14_2018"
 },
 {
  "year": 2018,
  "date": "May 10, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#may_10_2018"
 },
 {
  "year": 2018,
  "date": "April 22-25, 2018",
  "title": "energy, climate simulations and analytics",
  "type": "Workshop",
  "url": "/events/ixpug-kaust-spring-conference-2018/"
 },
 {
  "year": 2018,
  "date": "April 12, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#april_12_2018"
 },
 {
  "year": 2018,
  "date": "March 8, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop"
 },
 {
  "year": 2018,
  "date": "March 5-7, 2018",
  "title": "IXPUG Annual Spring Conference",
  "type": "Annual meeting",
  "url": "/events/spring2018/"
 },
 {
  "year": 2018,
  "date": "February 8, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#february_08_2018"
 },
 {
  "year": 2018,
  "date": "January 28-31, 2018",
  "title": "IXPUG Workshop at HPC Asia Conference",
  "type": "Workshop",
  "url": "/events/ixpug-hpcasia2018/"
 },
 {
  "year": 2018,
  "date": "January 11, 2018",
  "title": "IXPUG Working Groups",
  "type": "Workshop",
  "url": "/webinar-series/#january_11_2018"
 },
 {
  "year": 2017,
  "date": "November 14, 2017",
  "title": "IXPUG BOF at SC17",
  "type": "BoF",
  "url": "/events/sc17bof/"
 },
 {
  "year": 2017,
  "date": "June 22, 2017",
  "title": "IXPUG Workshop: \"Experiences on Intel Knights Landing at the One Year Mark\"",
  "type": "Workshop"
 },
 {
  "year": 2017,
  "date": "June 19, 2017",
  "title": "IXPUG \"Birds of a Feather\" (BOF) at ISC: Achieving Performance on Large-Scale Intel Xeon Phi Knights Landing Systems",
  "type": "BoF",
  "url": "/events/isc17-bof/"
 },
 {
  "year": 2017,
  "date": "",
  "title": "IXPUG Russia Annual Meeting",
  "type": "Annual meeting",
  "url": "/events/russia-2017/"
 },
 {
  "year": 2017,
  "date": "May 22-25, 2017",
  "title": "IXPUG Software-Defined Visualization Workshop",
  "type": "Workshop",
  "url": "/events/swdvis-2017/"
 },
 {
  "year": 2017,
  "date": "April 10-13, 2017",
  "title": "IXPUG Annual Spring Meeting",
  "type": "Annual meeting"
 },
 {
  "year": 2016,
  "date": "June 23, 2016",
  "title": "ISC’16 Workshop: “Application Performance on Intel Xeon Phi – Being Prepared for Knights Landing and Beyond”",
  "type": "Workshop",
  "url": "/events/ixpug-isc-2016-workshop/"
 },
 {
  "year": 2016,
  "date": "June 22, 2016",
  "title": "ISC’16 Birds of Feather (BoF): “Gearing Up Application Performance for Intel Xeon Phi (KNL) Supercomputers”",
  "type": "BoF",
  "url": "/events/ixpug-isc-2016-bof13/"
 },
 {
  "year": 2016,
  "date": "June 18, 2016",
  "title": "TACC Knights Landing Tutorial",
  "type": "Workshop"
 },
 {
  "year": 2016,
  "date": "September 2016",
  "title": "IXPUG 2016 Annual Meeting",
  "place": "Argonne National Laboratory, Illinois, USA",
  "type": "Annual meeting",
  "url": "/events/ixpug-2016/"
 },
 {
  "year": 2015,
  "date": "September 28 – October 2, 2015",
  "title": "IXPUG Annual Meeting 2015",
  "place": "Lawrence Berkeley National Laboratory, California, USA",
  "type": "Annual meeting"
 },
 {
  "year": 2014,
  "date": "2014",
  "title": "IXPUG Annual Meeting 2014",
  "place": "TACC, Austin, Texas, USA",
  "type": "Annual meeting"
 },
 {
  "year": 2013,
  "date": "2013",
  "title": "IXPUG Annual Meeting 2013",
  "place": "TACC, Austin, Texas, USA",
  "type": "Annual meeting"
 }
];

/* Old ixpug.org pages are routed through the Internet Archive; local and other links are left alone. */
function link(u) {
  return /^https?:\/\/(www\.)?ixpug\.org/.test(u) ? "https://web.archive.org/web/2/" + u : u;
}
function el(tag, cls, text) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (text) e.textContent = text;
  return e;
}
function renderUpcoming(target) {
  EVENTS.filter(function (e) { return e.upcoming; }).forEach(function (e) {
    var c = el("article", "card");
    c.appendChild(el("div", "when", e.date));
    c.appendChild(el("div", "name", e.title));
    if (e.place) c.appendChild(el("p", "where", e.place));
    if (e.note) c.appendChild(el("p", "note", e.note));
    if (e.url) { var a = el("a", "go", "Event page"); a.href = link(e.url); c.appendChild(a); }
    target.appendChild(c);
  });
}
function renderArchive(target, type) {
  target.innerHTML = "";
  var past = EVENTS.filter(function (e) { return !e.upcoming; });
  var years = [];
  past.forEach(function (e) { if (years.indexOf(e.year) === -1) years.push(e.year); });
  var shown = 0;
  years.forEach(function (y) {
    var items = past.filter(function (e) { return e.year === y && (type === "all" || e.type === type); });
    if (!items.length) return;
    shown += items.length;
    var sec = el("div", "year");
    sec.appendChild(el("h3", null, String(y)));
    var ul = el("ul");
    items.forEach(function (e) {
      var li = el("li");
      var t = el("div", "row-title");
      if (e.url) { var a = el("a", null, e.title); a.href = link(e.url); t.appendChild(a); }
      else t.appendChild(document.createTextNode(e.title));
      t.appendChild(el("span", "tag", e.type));
      li.appendChild(t);
      li.appendChild(el("p", "row-meta", [e.date, e.place].filter(Boolean).join(", ")));
      if (e.note) li.appendChild(el("p", "row-meta", e.note));
      if (!e.url) li.appendChild(el("p", "nolink", "Page link to be added"));
      ul.appendChild(li);
    });
    sec.appendChild(ul);
    target.appendChild(sec);
  });
  if (!shown) target.appendChild(el("p", null, "No events of this type are listed yet."));
}
