document.addEventListener('DOMContentLoaded', () => {
  const approvalModal = document.getElementById('approval-modal');
  const dateOptions = document.querySelectorAll('[data-date-option]');
  const dmMessage = document.getElementById('dm-message');
  const copyButton = document.getElementById('btn-copy-dm');
  const copyButtonText = document.getElementById('copy-btn-text');
  const copyFeedback = document.getElementById('copy-feedback');
  const closeApprovalButton = document.getElementById('btn-close-modal');
  const closeRejectButton = document.getElementById('btn-close-reject');
  const rejectModal = document.getElementById('reject-modal');

  const resetDateChoice = () => {
    dateOptions.forEach((option) => {
      option.setAttribute('aria-pressed', 'false');
      option.classList.remove('border-wine-border', 'bg-wine-soft', 'text-wine');
      option.classList.add('border-stone-200', 'bg-white');
    });

    dmMessage.textContent = 'Escolhe uma opção acima para preparar o convite.';
    copyButton.disabled = true;
    copyButtonText.textContent = 'Copiar convite pra mandar na DM';
    copyFeedback.classList.add('opacity-0');
  };

  dateOptions.forEach((option) => {
    option.addEventListener('click', () => {
      dateOptions.forEach((item) => {
        const selected = item === option;
        item.setAttribute('aria-pressed', String(selected));
        item.classList.toggle('border-wine-border', selected);
        item.classList.toggle('bg-wine-soft', selected);
        item.classList.toggle('text-wine', selected);
        item.classList.toggle('border-stone-200', !selected);
        item.classList.toggle('bg-white', !selected);
      });

      dmMessage.textContent =
        `Amei o sim! 😄 Vamos sair ${option.dataset.dateOption.toLowerCase()}? ` +
        'Prometo escolher um lugar legal — e aceito pedidos de sobremesa.';
      copyButton.disabled = false;
      copyButtonText.textContent = 'Copiar convite pra mandar na DM';
    });
  });

  new MutationObserver(() => {
    if (!approvalModal.classList.contains('hidden')) {
      resetDateChoice();
    }
  }).observe(approvalModal, { attributes: true, attributeFilter: ['class'] });

  const closeOnEscape = (event) => {
    if (event.key !== 'Escape') return;

    if (!approvalModal.classList.contains('hidden')) {
      closeApprovalButton.click();
    } else if (!rejectModal.classList.contains('hidden')) {
      closeRejectButton.click();
    }
  };

  document.addEventListener('keydown', closeOnEscape);
});
