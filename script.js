const $ = (id) => document.getElementById(id);
const EMAIL = $("email").textContent;
document.documentElement.classList.add("js");

// Phone menu
const menu = $("menu");
const menuButton = $("menu-button");
function openMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", open);
}
menuButton.addEventListener("click", () => openMenu(!menu.classList.contains("open")));
menu.addEventListener("click", (e) => { if (e.target.closest("a")) openMenu(false); });
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && menu.classList.contains("open")) {
    openMenu(false);
    menuButton.focus();
  }
});

// Download link
if (DOWNLOAD_URL) {
  for (const link of document.querySelectorAll("[data-download]")) {
    link.href = DOWNLOAD_URL;
    link.textContent = "Download for Windows";
  }
  const link = document.createElement("a");
  link.className = "button";
  link.href = DOWNLOAD_URL;
  link.textContent = "Download for Windows";
  $("download-main").replaceChildren(link);
  $("download-note").remove();
}

// Creator photo and LinkedIn
if (PROFILE_PHOTO) {
  const photo = new Image();
  photo.alt = "Md Minhajul Islam Munna";
  photo.onload = () => $("photo").replaceChildren(photo);
  photo.src = PROFILE_PHOTO;
}
if (LINKEDIN_URL) {
  const card = $("linkedin").firstElementChild;
  const link = document.createElement("a");
  link.href = LINKEDIN_URL;
  link.target = "_blank";
  link.rel = "noopener";
  link.append(...card.childNodes);
  link.querySelector("small").textContent = "Md Minhajul Islam Munna";
  card.replaceWith(link);
}

// Email links open the mail app on phones and tablets, and a new Gmail message on a PC.
if (matchMedia("(hover: hover) and (pointer: fine)").matches) {
  for (const link of document.querySelectorAll("[data-email]")) {
    link.href = "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(EMAIL);
    link.target = "_blank";
    link.rel = "noopener";
  }
  $("mail-hint").textContent = "Opens Gmail in a new tab";
}

$("copy").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(EMAIL);
    $("copy-status").textContent = "Email address copied.";
  } catch {
    getSelection().selectAllChildren($("email"));
    $("copy-status").textContent = "Press Ctrl+C to copy the selected address.";
  }
});

// Suggestion box
const form = $("suggest");
const send = $("send");
const formStatus = $("form-status");

function showStatus(text, bad = false) {
  formStatus.textContent = text;
  formStatus.classList.toggle("bad", bad);
}

function check(input, error, ok) {
  error.hidden = ok;
  input.setAttribute("aria-invalid", !ok);
  if (!ok) input.focus();
  return ok;
}

if (WEB3FORMS_KEY) {
  send.disabled = false;
  send.textContent = "Send";
  showStatus("");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  if (!WEB3FORMS_KEY || send.disabled) return;

  const { message, name, email, botcheck } = form.elements;
  const emailOk = check(email, $("reply-error"), email.checkValidity());
  const messageOk = check(message, $("message-error"), message.value.trim() !== "");
  if (!emailOk || !messageOk) return;

  const data = {
    access_key: WEB3FORMS_KEY,
    subject: "DeskBondhu: suggestion from the website",
    from_name: "DeskBondhu website",
    name: name.value.trim() || "Not given",
    message: message.value.trim(),
    botcheck: botcheck.checked,
  };
  if (email.value.trim()) data.email = email.value.trim();

  send.disabled = true;
  showStatus("Sending...");
  try {
    const answer = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify(data),
    });
    if (!answer.ok) throw new Error("Web3Forms answered " + answer.status);
    form.reset();
    showStatus("Thank you! Your comment was sent.");
  } catch (error) {
    console.error(error);
    showStatus("Your comment was not sent. Please try again, or send an email.", true);
  }
  send.disabled = false;
});

// Mark the current section in the menu. The section without an id belongs to Home.
const sections = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (!entry.isIntersecting) continue;
    for (const link of menu.querySelectorAll('a[href^="#"]')) {
      if (link.hash === "#" + (entry.target.id || "home")) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-40% 0px -55% 0px" });
document.querySelectorAll("main section").forEach((section) => sections.observe(section));

// Blocks come in each time they scroll into view, from below or from above.
// They are hidden again only when they are completely off the screen.
const blocks = document.querySelectorAll(".hero-text, .shots, .desk, .intro > *, .cards > li, .steps > li, .details > img, .details dl > div, .creator, .download-grid > div, .install > li, .contact-grid > div, form");

// The margins are larger than the distance the blocks move, so a moving block cannot leave the screen again.
const enter = new IntersectionObserver((entries) => {
  const seen = new Map();
  for (const { target, isIntersecting, boundingClientRect: box } of entries) {
    if (!isIntersecting || !target.classList.contains("wait")) continue;
    const group = target.parentElement;
    const order = seen.get(group) || 0;
    seen.set(group, order + 1);
    const fromAbove = box.top + box.height / 2 < innerHeight / 2;
    target.style.setProperty("--from", fromAbove ? -1 : 1);
    target.style.setProperty("--delay", order * (group.matches(".steps") ? 0.35 : 0.11) + "s");
    target.classList.replace("wait", "shown");
  }
}, { rootMargin: "-120px 0px -70px 0px" });

const leave = new IntersectionObserver((entries) => {
  for (const { target, isIntersecting } of entries) {
    if (isIntersecting || target.contains(document.activeElement)) continue;
    target.classList.remove("shown");
    target.classList.add("wait");
  }
});

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  for (const block of blocks) {
    leave.observe(block);
    enter.observe(block);
    // The finished animation would block the hover effect, so take it off.
    block.addEventListener("animationend", (e) => {
      if (e.target === block && !block.closest(".steps")) block.classList.remove("shown");
    });
  }
}
