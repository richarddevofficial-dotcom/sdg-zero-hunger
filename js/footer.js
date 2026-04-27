export function loadFooter() {
  const footer = document.createElement("footer");

  footer.className =
    "bg-yellow-400 dark:bg-yellow-500 text-center p-6 mt-10 space-y-2";

  footer.innerHTML = `
    <p class="font-medium">© 2026 SDG Platform | Built & Maintained by Drichi</p>
    
    <p class="text-sm">
      Contact: 
      <a href="mailto:richard.dev.official@gmail.com" class="underline hover:text-blue-500">
        richard.dev.official@gmail.com
      </a>
    </p>
  `;

  document.body.appendChild(footer);
}
