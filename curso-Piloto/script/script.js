    const pilotPathButton = document.getElementById('pilot-path-button');
    const pilotPathDialog = document.getElementById('pilot-path-dialog');

    // Abre e fecha a janela com informações sobre a carreira de piloto.
    pilotPathButton.addEventListener('click', () => {
      pilotPathDialog.showModal();
    });

    document.getElementById('pilot-path-close').addEventListener('click', () => {
      pilotPathDialog.close();
    });

    const aboutButton = document.getElementById('about-button');
    const aboutTitle = document.getElementById('about-title');

    // Alterna a visibilidade do título "Sobre o curso" e atualiza o estado acessível do botão.
    aboutButton.addEventListener('click', () => {
      const visible = aboutTitle.classList.toggle('is-visible');
      aboutButton.setAttribute('aria-expanded', String(visible));
    });

    // Fecha a disciplina pelo teclado e devolve o foco ao título.
    document.querySelector('.accordion').addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;

      const discipline = event.target.closest('details[open]');
      if (!discipline) return;

      event.preventDefault();
      discipline.open = false;
      discipline.querySelector('summary').focus();
    });
