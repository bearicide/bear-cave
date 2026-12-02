(() => {
  const panel = document.querySelector('#embed-panel');
  const field = document.querySelector('#embed');
  const status = document.querySelector('#status');

  for (const button of document.querySelectorAll('[data-art]')) {
    button.addEventListener('click', async () => {
      const link = document.createElement('a');
      link.href = new URL(button.dataset.url, document.baseURI).href;
      const image = document.createElement('img');
      image.src = new URL(button.dataset.art, document.baseURI).href;
      image.alt = button.dataset.title;
      image.style.cssText = 'display:block;max-width:100%;height:auto';
      link.append(image);

      const code = link.outerHTML;
      field.value = code;
      panel.open = true;
      try {
        await navigator.clipboard.writeText(code);
        status.textContent = 'Embed copied.';
      } catch {
        field.focus();
        field.select();
        status.textContent = 'Copy the selected embed code.';
      }
    });
  }
})();
