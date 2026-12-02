// Adds a slim "back to Code" bar to the old projects, in place of their original navigation.
const appBar = document.querySelector("nav");
if (appBar) {
  if (document.querySelector("main")) document.body.classList.add("app-page");
  appBar.className = "app-bar";
  appBar.innerHTML =
    '<a class="app-bar-name" href="/">Eloise Salmon</a>' +
    '<a href="/code/">&larr; Back to code</a>';
}
