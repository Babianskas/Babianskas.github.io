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