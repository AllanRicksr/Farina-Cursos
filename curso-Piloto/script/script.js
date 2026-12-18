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
    if (aboutButton && aboutTitle) {
      aboutButton.addEventListener('click', () => {
        const visible = aboutTitle.classList.toggle('is-visible');
        aboutButton.setAttribute('aria-expanded', String(visible));
      });
    }

    // Fecha a disciplina pelo teclado e devolve o foco ao título.
    document.querySelector('.accordion').addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;

      const discipline = event.target.closest('details[open]');
      if (!discipline) return;

      event.preventDefault();
      discipline.open = false;
      discipline.querySelector('summary').focus();
    });

    const professoresDetails = document.getElementById('professores');
    const professoresButtons = document.querySelectorAll('[data-professores-toggle]');
    const professoresGrid = professoresDetails.querySelector('.professores-grid');
    const professorCards = [...professoresGrid.querySelectorAll('.professor-card')];

    const updateProfessorCardBorders = () => {
      professorCards.forEach((card) => {
        card.classList.remove('has-neighbor-left', 'has-neighbor-right');
      });

      if (!professoresDetails.open) return;

      const rows = new Map();
      professorCards.forEach((card) => {
        const rowTop = card.offsetTop;
        if (!rows.has(rowTop)) rows.set(rowTop, []);
        rows.get(rowTop).push(card);
      });

      rows.forEach((row) => {
        row.forEach((card, index) => {
          if (index > 0) card.classList.add('has-neighbor-left');
          if (index < row.length - 1) card.classList.add('has-neighbor-right');
        });
      });
    };

    const professorCardsObserver = new ResizeObserver(updateProfessorCardBorders);
    professorCardsObserver.observe(professoresGrid);
    updateProfessorCardBorders();

    professoresButtons.forEach((button) => {
      button.addEventListener('click', () => {
        professoresDetails.open = !professoresDetails.open;
        button.setAttribute('aria-expanded', String(professoresDetails.open));
        professoresDetails.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    professoresDetails.addEventListener('toggle', () => {
      professoresButtons.forEach((button) => {
        button.setAttribute('aria-expanded', String(professoresDetails.open));
      });
      requestAnimationFrame(updateProfessorCardBorders);
    });
