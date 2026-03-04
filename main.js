




    const input = document.getElementById("name-input");
    const button = document.getElementById("submit-btn");
    const currentName = document.getElementById("currentName");
    const message = document.getElementById("message");

    let isSubmitted = false;
    input.addEventListener("input", () => {
      currentName.textContent = input.value;
    });
    button.addEventListener("click", () => {
      const value = input.value.trim();
      if (!value) return;

      if (!isSubmitted) {
        message.textContent = "";
        isSubmitted = true;
      }

      message.append(value, document.createElement("br"));
      input.value = "";
      currentName.textContent = "Names:";
    });
    message.addEventListener("mouseover", () => {
      message.style.backgroundColor = isSubmitted ? "#ffcccc" : "#ffe6f0";
    });

    message.addEventListener("mouseout", () => {
      message.style.backgroundColor = "white";
    });