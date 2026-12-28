/* Manteca Unified student calendars, read from the board-adopted PDFs
   2026-27 (adopted Nov 20, 2025) and 2027-28 (adopted Apr 8, 2026).
   Only special days are stored. A weekday between first and last that
   is not listed is a normal school day. */
(function (root) {
  "use strict";

  function iso(y, m, d) {
    return y + "-" + (m < 10 ? "0" : "") + m + "-" + (d < 10 ? "0" : "") + d;
  }
  function parse(s) {
    var p = s.split("-");
    return new Date(+p[0], +p[1] - 1, +p[2]);
  }
  function each(from, to, fn) {
    var a = parse(from), b = parse(to);
    for (var t = a; t <= b; t = new Date(t.getFullYear(), t.getMonth(), t.getDate() + 1)) {
      fn(iso(t.getFullYear(), t.getMonth() + 1, t.getDate()), t.getDay());
    }
  }
  function put(map, from, to, kind, note, extra) {
    each(from, to, function (id, dow) {
      if (dow === 0 || dow === 6) return;
      map[id] = Object.assign({ kind: kind, note: note || "" }, extra || {});
    });
  }
  function one(map, id, kind, note, extra) {
    map[id] = Object.assign({ kind: kind, note: note || "" }, extra || {});
  }

  function build(spec) {
    var map = {};
    spec.blocks.forEach(function (b) { put(map, b[0], b[1], b[2], b[3], b[4]); });
    spec.ones.forEach(function (o) { one(map, o[0], o[1], o[2], o[3]); });
    return {
      id: spec.id,
      district: "Manteca Unified",
      title: spec.title,
      adopted: spec.adopted,
      first: spec.first,
      last: spec.last,
      from: spec.from,
      to: spec.to,
      trimesters: spec.trimesters,
      semesters: spec.semesters,
      days: map
    };
  }

  var years = [
    build({
      id: "2026-27",
      title: "2026–2027",
      adopted: "Board adopted November 20, 2025",
      first: "2026-08-06",
      last: "2027-05-28",
      from: "2026-07-01",
      to: "2027-06-30",
      trimesters: [
        ["2026-08-06", "2026-11-06", "1st trimester"],
        ["2026-11-09", "2027-02-26", "2nd trimester"],
        ["2027-03-01", "2027-05-28", "3rd trimester"]
      ],
      semesters: [
        ["2026-10-02", "High school · end of 1st semester"],
        ["2026-12-18", "High school · end of 2nd semester"],
        ["2027-03-12", "High school · end of 3rd semester"],
        ["2027-05-28", "High school · end of 4th semester"]
      ],
      blocks: [
        ["2026-07-01", "2026-07-03", "closed", "Closed to the public"],
        ["2026-07-06", "2026-07-31", "summer", "Summer break · office open"],
        ["2026-10-05", "2026-10-09", "closed", "Fall break"],
        ["2026-11-26", "2026-11-27", "closed", "Thanksgiving"],
        ["2026-12-21", "2026-12-31", "closed", "Winter break"],
        ["2027-01-25", "2027-01-29", "min", "Elementary minimum day", { code: "E" }],
        ["2027-03-15", "2027-03-19", "closed", "Spring break"],
        ["2027-06-01", "2027-06-04", "summer", "Summer break · office open"],
        ["2027-06-07", "2027-06-11", "summer", "Summer break · office open"],
        ["2027-06-14", "2027-06-18", "closed", "Closed to the public"],
        ["2027-06-21", "2027-06-25", "closed", "Closed to the public"],
        ["2027-06-28", "2027-06-30", "closed", "Closed to the public"]
      ],
      ones: [
        ["2026-08-03", "prep", "Teacher prep · no students"],
        ["2026-08-04", "inservice", "Inservice · no students"],
        ["2026-08-05", "prep", "Teacher prep · no students"],
        ["2026-08-25", "min", "District-wide minimum day", { code: "D" }],
        ["2026-09-07", "closed", "Labor Day"],
        ["2026-09-08", "min", "Elementary minimum day", { code: "E" }],
        ["2026-09-09", "min", "Elementary minimum day", { code: "E" }],
        ["2026-09-10", "min", "Elementary minimum day", { code: "E" }],
        ["2026-09-11", "min", "Elementary minimum day", { code: "E" }],
        ["2026-09-14", "min", "Elementary minimum day", { code: "E" }],
        ["2026-09-24", "min", "Elementary minimum day", { code: "E" }],
        ["2026-10-01", "min", "High school minimum day", { code: "H" }],
        ["2026-10-02", "min", "District-wide minimum day", { code: "D" }],
        ["2026-10-21", "inservice", "Inservice · no students"],
        ["2026-10-30", "min", "Elementary minimum day", { code: "E" }],
        ["2026-11-05", "min", "Elementary minimum day", { code: "E" }],
        ["2026-11-11", "closed", "Veterans Day"],
        ["2026-11-25", "min", "District-wide minimum day", { code: "D" }],
        ["2026-12-17", "min", "High school minimum day", { code: "H" }],
        ["2026-12-18", "min", "District-wide minimum day", { code: "D" }],
        ["2027-01-01", "closed", "New Year's Day"],
        ["2027-01-04", "prep", "Teacher prep · no students"],
        ["2027-01-18", "closed", "Martin Luther King Jr. Day"],
        ["2027-02-03", "inservice", "Inservice · no students"],
        ["2027-02-12", "closed", "Lincoln's Birthday (observed)"],
        ["2027-02-15", "closed", "Washington's Birthday"],
        ["2027-02-26", "min", "Elementary minimum day", { code: "E" }],
        ["2027-03-11", "min", "High school minimum day", { code: "H" }],
        ["2027-03-12", "min", "District-wide minimum day", { code: "D" }],
        ["2027-03-25", "min", "District-wide minimum day", { code: "D" }],
        ["2027-03-26", "closed", "Closed to the public"],
        ["2027-03-29", "closed", "Closed to the public"],
        ["2027-04-06", "min", "High school minimum day", { code: "H" }],
        ["2027-04-15", "min", "Elementary minimum day", { code: "E" }],
        ["2027-05-25", "min", "High school minimum day", { code: "H" }],
        ["2027-05-26", "min", "High school minimum day", { code: "H" }],
        ["2027-05-27", "min", "District-wide minimum day", { code: "D" }],
        ["2027-05-28", "min", "District-wide minimum day", { code: "D" }],
        ["2027-05-31", "closed", "Memorial Day"]
      ]
    }),
    build({
      id: "2027-28",
      title: "2027–2028",
      adopted: "Board adopted April 8, 2026",
      first: "2027-08-05",
      last: "2028-05-26",
      from: "2027-07-01",
      to: "2028-06-30",
      trimesters: [
        ["2027-08-05", "2027-11-05", "1st trimester"],
        ["2027-11-08", "2028-02-25", "2nd trimester"],
        ["2028-02-28", "2028-05-26", "3rd trimester"]
      ],
      semesters: [
        ["2027-10-08", "High school · end of 1st semester"],
        ["2027-12-17", "High school · end of 2nd semester"],
        ["2028-03-10", "High school · end of 3rd semester"],
        ["2028-05-26", "High school · end of 4th semester"]
      ],
      blocks: [
        ["2027-07-01", "2027-07-02", "closed", "Closed to the public"],
        ["2027-07-05", "2027-07-09", "closed", "Closed to the public"],
        ["2027-07-12", "2027-07-16", "summer", "Summer break · office open"],
        ["2027-07-19", "2027-07-23", "summer", "Summer break · office open"],
        ["2027-07-26", "2027-07-30", "summer", "Summer break · office open"],
        ["2027-09-13", "2027-09-17", "min", "Elementary minimum day", { code: "E" }],
        ["2027-10-11", "2027-10-15", "closed", "Fall break"],
        ["2027-11-25", "2027-11-26", "closed", "Thanksgiving"],
        ["2027-12-20", "2027-12-24", "closed", "Winter break"],
        ["2027-12-27", "2027-12-31", "closed", "Winter break"],
        ["2028-01-24", "2028-01-28", "min", "Elementary minimum day", { code: "E" }],
        ["2028-03-13", "2028-03-17", "closed", "Spring break"],
        ["2028-05-30", "2028-05-31", "summer", "Summer break · office open"],
        ["2028-06-01", "2028-06-02", "summer", "Summer break · office open"],
        ["2028-06-05", "2028-06-09", "summer", "Summer break · office open"],
        ["2028-06-12", "2028-06-16", "closed", "Closed to the public"],
        ["2028-06-19", "2028-06-23", "closed", "Closed to the public"],
        ["2028-06-26", "2028-06-30", "closed", "Closed to the public"]
      ],
      ones: [
        ["2027-08-02", "prep", "Teacher prep · no students"],
        ["2027-08-03", "inservice", "Inservice · no students"],
        ["2027-08-04", "prep", "Teacher prep · no students"],
        ["2027-08-24", "min", "District-wide minimum day", { code: "D" }],
        ["2027-09-06", "closed", "Labor Day"],
        ["2027-09-23", "min", "Elementary minimum day", { code: "E" }],
        ["2027-10-07", "min", "High school minimum day", { code: "H" }],
        ["2027-10-08", "min", "District-wide minimum day", { code: "D" }],
        ["2027-10-19", "inservice", "Inservice · no students"],
        ["2027-10-29", "min", "Elementary minimum day", { code: "E" }],
        ["2027-11-04", "min", "Elementary minimum day", { code: "E" }],
        ["2027-11-11", "closed", "Veterans Day"],
        ["2027-11-24", "min", "District-wide minimum day", { code: "D" }],
        ["2027-12-16", "min", "High school minimum day", { code: "H" }],
        ["2027-12-17", "min", "District-wide minimum day", { code: "D" }],
        ["2028-01-03", "prep", "Teacher prep · no students"],
        ["2028-01-17", "closed", "Martin Luther King Jr. Day"],
        ["2028-02-03", "inservice", "Inservice · no students"],
        ["2028-02-14", "closed", "Lincoln's Birthday (observed)"],
        ["2028-02-21", "closed", "Washington's Birthday"],
        ["2028-02-25", "min", "Elementary minimum day", { code: "E" }],
        ["2028-03-09", "min", "High school minimum day", { code: "H" }],
        ["2028-03-10", "min", "District-wide minimum day", { code: "D" }],
        ["2028-03-23", "min", "District-wide minimum day", { code: "D" }],
        ["2028-04-13", "min", "District-wide minimum day", { code: "D" }],
        ["2028-04-14", "closed", "Spring break"],
        ["2028-04-17", "closed", "Spring break"],
        ["2028-05-23", "min", "High school minimum day", { code: "H" }],
        ["2028-05-24", "min", "High school minimum day", { code: "H" }],
        ["2028-05-25", "min", "District-wide minimum day", { code: "D" }],
        ["2028-05-26", "min", "District-wide minimum day", { code: "D" }],
        ["2028-05-29", "closed", "Memorial Day"]
      ]
    })
  ];

  var CHIP = {
    closed: "Nghỉ",
    summer: "Hè",
    prep: "Prep",
    inservice: "Insvc",
    min: ""
  };

  function yearOf(id) {
    for (var i = 0; i < years.length; i++) {
      if (id >= years[i].from && id <= years[i].to) return years[i];
    }
    return null;
  }

  function lookup(id) {
    var year = yearOf(id);
    if (!year) return null;
    var dow = parse(id).getDay();
    var weekend = dow === 0 || dow === 6;
    var hit = year.days[id];
    var info = null;
    if (hit && !weekend) {
      info = {
        kind: hit.kind,
        note: hit.note,
        code: hit.code || "",
        chip: hit.kind === "min" ? (hit.code || "Min") : (CHIP[hit.kind] || "")
      };
    } else if (!weekend && id >= year.first && id <= year.last) {
      info = { kind: "school", note: "", code: "", chip: "" };
    }
    if (!info) return null;
    if (id === year.first) {
      info.first = true;
      info.note = (info.note ? info.note + " · " : "") + "First day of school";
      if (!info.chip) info.chip = "Đầu năm";
    }
    if (id === year.last) {
      info.last = true;
      info.note = (info.note ? info.note + " · " : "") + "Last day of school";
      if (info.chip === "D" || info.chip === "E" || info.chip === "H") info.chip = info.chip + " · hết";
      else if (!info.chip) info.chip = "Hết năm";
    }
    year.trimesters.forEach(function (t, i) {
      if (id === t[1]) info.note = (info.note ? info.note + " · " : "") + "End of " + t[2];
      if (id === t[0] && i > 0) info.note = (info.note ? info.note + " · " : "") + "Start of " + t[2];
    });
    year.semesters.forEach(function (s) {
      if (id === s[0]) info.note = (info.note ? info.note + " · " : "") + s[1];
    });
    info.year = year.title;
    info.district = year.district;
    info.off = info.kind === "closed" || info.kind === "summer" || info.kind === "prep" || info.kind === "inservice";
    return info;
  }

  root.School = { years: years, lookup: lookup };
})(typeof globalThis !== "undefined" ? globalThis : this);
