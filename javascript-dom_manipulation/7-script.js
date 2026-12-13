const list = document.querySelector('#list_movies');
const url = 'https://swapi-api.hbtn.io/api/films/?format=json';

fetch(url)
  .then((response) => response.json())
  .then((data) => {
    data.results.forEach((film) => {
      const li = document.createElement('li');
      li.textContent = film.title;
      list.appendChild(li);
    });
  });
