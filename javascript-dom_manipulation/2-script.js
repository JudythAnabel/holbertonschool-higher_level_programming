const redHeader = document.querySelector('#red_header');

redHeader.addEventListener('click', () => {
  document.querySelector('header').classList.add('red');
});
