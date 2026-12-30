(() => {
  const printButton = document.getElementById('printResume');
  if (printButton) printButton.addEventListener('click', () => window.print());
})();
