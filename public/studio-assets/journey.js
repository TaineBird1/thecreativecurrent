// Illustrative scenarios only. No network requests, customer data, or messages.
(() => {
  const scenarios = {
    hospitality: [
      ["Website & SEO", "Found through search", "A couple looking for a mountain escape finds your lodge’s room and availability information.", "The website manager keeps the details current; the SEO writer makes useful pages easier to find."],
      ["Receptionist", "New guest enquiry", "“Do you have a room for two, 12–15 February? Is breakfast included?”", "The receptionist captures dates, guest numbers and questions for your team."],
      ["Sales assistant", "Reply & quote prepared", "Draft: “Thanks for getting in touch. Here’s a sample stay estimate and what’s included.”", "A person checks rates and availability, approves the reply and quote, then sends them."],
      ["Receptionist", "Booking ready for your team", "The guest accepts the proposed stay. A booking checklist and deposit details are prepared.", "Your team checks availability and confirms the booking manually. No automatic payment or confirmation."],
      ["Website manager", "Your weekly report", "Illustrative summary: one new enquiry, one quote prepared, one booking to confirm. Suggested update: make breakfast details easier to find.", "See what happened, what needs your approval and what we recommend improving next."]
    ],
    trades: [
      ["Website & SEO", "Found through search", "A homeowner searches for solar installation and finds your service page and enquiry form.", "The website manager keeps service details current; the SEO writer improves useful search content."],
      ["Receptionist", "New job enquiry", "“Can you quote for backup power at my home? I’m available next week.”", "The receptionist captures the location, requirements and preferred survey dates."],
      ["Sales assistant", "Reply & quote prepared", "Draft: “Thanks for your enquiry. Here’s a proposed survey and an indicative estimate.”", "A person checks the scope and pricing, approves the quote and decides when to send it."],
      ["Receptionist", "Site visit ready for approval", "The customer requests a visit. The team prepares booking details and a follow-up.", "Your team confirms the appointment and handles any deposit manually. Nothing is booked automatically."],
      ["Website manager", "Your weekly report", "Illustrative summary: one new lead, one quote prepared, one site visit to confirm. Suggested update: add a backup-power FAQ.", "See outstanding actions, customer progress and the next website improvement."]
    ]
  };
  const stepLabels = ["Find", "Enquire", "Reply & quote", "Book", "Weekly report"];
  document.querySelectorAll("[data-journey]").forEach(root => {
    let industry = root.dataset.defaultMode === "trades" ? "trades" : "hospitality";
    let step = 0;
    const modeButtons = [...root.querySelectorAll("[data-journey-mode]")];
    const steps = [...root.querySelectorAll("[data-journey-step]")];
    const prev = root.querySelector("[data-journey-prev]");
    const next = root.querySelector("[data-journey-next]");
    function render() {
      const [role, title, example, owner] = scenarios[industry][step];
      modeButtons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.journeyMode === industry)));
      steps.forEach((b,i) => { b.setAttribute("aria-pressed", String(i===step)); if(i===step)b.setAttribute("aria-current","step"); else b.removeAttribute("aria-current"); });
      root.querySelector("[data-journey-count]").textContent = `Step ${step + 1} of ${stepLabels.length}`;
      root.querySelector("[data-journey-role]").textContent = role;
      root.querySelector("[data-journey-title]").textContent = title;
      root.querySelector("[data-journey-example]").textContent = example;
      root.querySelector("[data-journey-owner]").textContent = owner;
      prev.disabled = step === 0;
      next.textContent = step === stepLabels.length - 1 ? "Start again" : "Next step →";
    }
    modeButtons.forEach(b => b.addEventListener("click", () => { industry=b.dataset.journeyMode; step=0; render(); }));
    steps.forEach((b,i) => b.addEventListener("click", () => {step=i; render();}));
    prev.addEventListener("click", () => {if(step>0){step--;render();}});
    next.addEventListener("click", () => {step=(step+1)%stepLabels.length;render();});
    render();
  });
  // The artwork's preview links move the same local demo to the relevant stage.
  document.querySelectorAll("[data-preview-step]").forEach(link => {
    link.addEventListener("click", () => {
      document.querySelector(`[data-journey-step="${link.dataset.previewStep}"]`)?.click();
    });
  });
})();
