document.documentElement.classList.add('js');
document.addEventListener('DOMContentLoaded', () => {
  if (!document.querySelector('.back-top'))
    document.documentElement.classList.remove('js');
});
