// 11 laboratorinis darbas - JavaScript formos

document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("contactForm");
  const submitBtn = document.getElementById("submitBtn");
  const clearBtn = document.getElementById("clearBtn");
  const formResult = document.getElementById("formResult");
  const averageResult = document.getElementById("averageResult");

  const fields = form.querySelectorAll("input");

  // Duomenu validacija
  function validateField(field, showError = true) {

    const value = field.value.trim();
    let error = "";

    if (value === "") {
      error = "Šis laukas yra privalomas.";
    } else if (field.id === "vardas" || field.id === "pavarde") {
      if (!/^\p{L}+$/u.test(value)) {
        error = "Galima įvesti tik raides.";
      }
    } else if (field.id === "email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        error = "Neteisingas el. pašto formatas.";
      }
    } else if (field.id === "telefonas") {
      if (!/^\+370 6\d{2} \d{5}$/.test(value)) {
        error = "Neteisingas telefono numeris.";
      }
    } else if (field.type === "number") {
      if (Number(value) < 1 || Number(value) > 10 ||
          !Number.isInteger(Number(value))) {
        error = "Įveskite sveiką skaičių nuo 1 iki 10.";
      }
    }

    if (showError) {
      field.classList.toggle("is-invalid", error !== "");
      field.nextElementSibling.textContent = error;
    }

    return error === "";
  }

  // Mygtuko aktyvumo tikrinimas
  function checkForm() {
    const valid = Array.from(fields).every(function (field) {
      return validateField(field, false);
    });

    submitBtn.disabled = !valid;
  }

  // Telefono numerio formatavimas
  const phone = document.getElementById("telefonas");

  phone.setAttribute("inputmode", "numeric");

  phone.addEventListener("input", function () {

    let digits = phone.value.replace(/\D/g, "");

    if (digits.startsWith("370")) {
      digits = digits.slice(3);
    }

    digits = digits.slice(0, 8);

    if (digits.length === 0) {
      phone.value = "";
    } else {
      phone.value = "+370 " + digits.slice(0, 3);

      if (digits.length > 3) {
        phone.value += " " + digits.slice(3);
      }
    }

  });

  // Validacija realiu laiku
  fields.forEach(function (field) {

    field.addEventListener("input", function () {
      validateField(field);
      checkForm();
    });

    field.addEventListener("blur", function () {
      validateField(field);
      checkForm();
    });

  });

  // Formos pateikimas
  form.addEventListener("submit", function (event) {

    event.preventDefault();

    const valid = Array.from(fields).map(function (field) {
      return validateField(field);
    }).every(Boolean);

    if (!valid) return;

    // JavaScript objektas
    const data = {
      vardas: document.getElementById("vardas").value.trim(),
      pavarde: document.getElementById("pavarde").value.trim(),
      email: document.getElementById("email").value.trim(),
      telefonas: phone.value,
      adresas: document.getElementById("adresas").value.trim(),
      klausimas1: Number(document.getElementById("klausimas1").value),
      klausimas2: Number(document.getElementById("klausimas2").value),
      klausimas3: Number(document.getElementById("klausimas3").value)
    };

    // Objekto isvedimas i konsole
    console.log(data);

    // Duomenu atvaizdavimas svetaineje
    formResult.replaceChildren();

    const results = {
      "Vardas": data.vardas,
      "Pavardė": data.pavarde,
      "El. paštas": data.email,
      "Tel. numeris": data.telefonas,
      "Adresas": data.adresas,
      "Svetainės dizainas": data.klausimas1,
      "Svetainės patogumas": data.klausimas2,
      "Svetainės turinys": data.klausimas3
    };

    Object.entries(results).forEach(function ([label, value]) {
      const p = document.createElement("p");
      p.textContent = label + ": " + value;
      formResult.appendChild(p);
    });

    // Vertinimu vidurkio skaiciavimas
    const average = (
      data.klausimas1 +
      data.klausimas2 +
      data.klausimas3
    ) / 3;

    averageResult.textContent =
      data.vardas + " " + data.pavarde + ": " +
      average.toFixed(2);

  });

  // Formos isvalymas
  clearBtn.addEventListener("click", function () {

    form.reset();

    fields.forEach(function (field) {
      field.classList.remove("is-invalid");
      field.nextElementSibling.textContent = "";
    });

    formResult.textContent = "";
    averageResult.textContent = "";
    submitBtn.disabled = true;

  });

  checkForm();

});
// ==========================================
// 12 laboratorinis darbas
// Kompetenciju pazangos modulis
// ==========================================

document.addEventListener("DOMContentLoaded", function () {

  // Igudziu masyvas
  const skills = [
    { name: "Mikrovaldikliai", status: "Planuojama", xp: 60 },
    { name: "PCB projektavimas", status: "Planuojama", xp: 50 },
    { name: "C programavimas", status: "Mokomasi", xp: 40 },
    { name: "Signalų analizė", status: "Mokomasi", xp: 50 },
    { name: "MATLAB", status: "Atlikta", xp: 60 },
    { name: "KiCad", status: "Atlikta", xp: 40 },
    { name: "Multimetro naudojimas", status: "Atlikta", xp: 30 },
    { name: "Osciloskopo naudojimas", status: "Atlikta", xp: 50 }
  ];

  const statuses = ["Planuojama", "Mokomasi", "Atlikta"];
  // Igudziu busenu issaugojimas
function saveSkills() {

  localStorage.setItem(
    "competencySkills",
    JSON.stringify(skills)
  );

}

// Igudziu busenu atkurimas
function loadSkills() {

  const saved = localStorage.getItem("competencySkills");

  if (saved) {

    const savedSkills = JSON.parse(saved);

    skills.forEach(function (skill) {

      const savedSkill = savedSkills.find(
        item => item.name === skill.name
      );

      if (savedSkill && statuses.includes(savedSkill.status)) {
        skill.status = savedSkill.status;
      }

    });

  }

}

  // 1. Dinaminis korteliu generavimas
  function renderSkills() {

    const columns = {
      "Planuojama": document.getElementById("plannedSkills"),
      "Mokomasi": document.getElementById("learningSkills"),
      "Atlikta": document.getElementById("finishedSkills")
    };

    Object.values(columns).forEach(function (column) {
      column.replaceChildren();
    });

    skills.forEach(function (skill, index) {

      const card = document.createElement("div");
      card.className = "skill-card";

      const title = document.createElement("h4");
      title.textContent = skill.name;

      const status = document.createElement("p");
      status.textContent = "Būsena: " + skill.status;

      const xp = document.createElement("span");
      xp.textContent = skill.xp + " XP";

      const select = document.createElement("select");
      select.className = "skill-status";
      select.setAttribute("aria-label", skill.name + " būsena");

      statuses.forEach(function (item) {

        const option = document.createElement("option");
        option.value = item;
        option.textContent = item;

        if (item === skill.status) {
          option.selected = true;
        }

        select.appendChild(option);

      });

      select.addEventListener("change", function () {
        changeStatus(index, select.value);
      });

      card.append(title, status, xp, select);

      columns[skill.status].appendChild(card);

    });

  }

  // 2. Igudzio busenos keitimas
  function changeStatus(index, newStatus) {

  skills[index].status = newStatus;

  saveSkills();

  updateModule();

}
  // 3. Bendro XP skaiciavimas
  function calculateXP() {

    return skills
      .filter(skill => skill.status === "Atlikta")
      .reduce((sum, skill) => sum + skill.xp, 0);

  }

  // 4. Lygio ir rango nustatymas
  function getLevel(xp) {

    if (xp >= 300) {
      return {
        level: 4,
        rank: "Profesionalas",
        min: 300,
        max: 300
      };
    } else if (xp >= 150) {
      return {
        level: 3,
        rank: "Specialistas",
        min: 150,
        max: 300
      };
    } else if (xp >= 50) {
      return {
        level: 2,
        rank: "Praktikantas",
        min: 50,
        max: 150
      };
    } else {
      return {
        level: 1,
        rank: "Pradedantysis",
        min: 0,
        max: 50
      };
    }

  }

  // 5. XP, lygio ir rango atnaujinimas
  function updateXP() {

    const xp = calculateXP();
    const info = getLevel(xp);

    document.getElementById("totalXP").textContent =
      xp + " XP";

    document.getElementById("currentLevel").textContent =
      info.level;

    document.getElementById("currentRank").textContent =
      info.rank;

    updateProgress(xp, info);

  }

  // 6. Progreso juostos atnaujinimas
  function updateProgress(xp, info) {

    let progress;

    if (info.level === 4) {
      progress = 100;
    } else {
      progress = Math.round(
        (xp - info.min) /
        (info.max - info.min) * 100
      );
    }

    const xpFill = document.getElementById("xpFill");

    xpFill.style.width = progress + "%";
    xpFill.textContent = progress + "%";

    const progressText =
      document.getElementById("xpProgressText");

    if (info.level === 4) {
      progressText.textContent =
        xp + " XP – pasiektas maksimalus lygis (100%)";
    } else {
      progressText.textContent =
        xp + " / " + info.max + " XP (" + progress + "%)";
    }

  }

  // 7. Igudziu statistikos atnaujinimas
  function updateStatistics() {

    const total = skills.length;

    const completed = skills.filter(function (skill) {
      return skill.status === "Atlikta";
    }).length;

    const percent = Math.round(completed / total * 100);

    document.getElementById("totalSkills").textContent =
      total;

    document.getElementById("completedSkills").textContent =
      completed;

    document.getElementById("completedPercent").textContent =
      percent + "%";

  }

  // 8. Viso modulio atnaujinimas
  function updateModule() {

    renderSkills();
    updateXP();
    updateStatistics();

  }

  // Pradinis modulio paleidimas
loadSkills();
updateModule();

});