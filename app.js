let output = "";
let operators = ["+", "-", "*", "/"];

document.addEventListener("click", (e) => {
  const val = e.target.closest(".btn-box");
  if (!val) return;

  const input = val.innerText.trim();
  const display = document.getElementById("a");

  if (input === "C") {
    output = "";
    display.innerText = "0";
    return;
  } else if (input === "=") {
    try {
      const last_char = output.slice(-1);
      if (operators.includes(last_char)) return;

      output = String(eval(output));
      display.innerText = output;
    } catch {
      display.innerText = "Error";
      output = "";
    }
    return;
  } else if (input === "DEL") {
    output = output.slice(0, -1);
    display.innerText = output || "0";
  } else {
    const last_char = output.slice(-1);

    if (operators.includes(input) && operators.includes(last_char)) {
      return;
    }

    output += input;
    display.innerText = output;
  }
});
