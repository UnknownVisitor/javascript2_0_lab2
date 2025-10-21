(function() {
  const example = document.getElementById('example')
  const cw1 = document.getElementById('cw1')
  const cw2 = document.getElementById('cw2')
  const cw3 = document.getElementById('cw3')
  const answer = document.getElementById('answer')

  example.addEventListener("click", function() {
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json())
      .then(array => {
        console.log(array)
        answer.innerHTML = JSON.stringify(array);
      })
  })

  // Com2_1.1
  cw1.addEventListener("click", function() {
    // 1. Pobieranie wszystkich postów metodą GET.
    fetch('https://jsonplaceholder.typicode.com/posts')
      .then(response => response.json()) // Konwersja na Java Script
      .then(posts => {
        // 2. Wyświetlanie postów w elemencie "answer" za pomocą znaczników HTML (wypunktowanie).
        let htmlContent = '<ul>';

        // Iteracja przez każdy post i tworzenie elementu listy (li)
        posts.forEach(post => {
          htmlContent += `
            <li>
              <strong>ID:</strong> ${post.id}<br>
              <strong>Tytuł (Title):</strong> ${post.title}<br>
              <strong>Treść (Body):</strong> ${post.body}
            </li>
            <hr>
          `;
        });

        htmlContent += '</ul>';

        // Wstawienie HTML do elementu answer
        answer.innerHTML = htmlContent;
      })
      .catch(error => {
        console.error('Błąd podczas pobierania danych:', error);
        answer.innerHTML = `<p style="color: red;">Błąd podczas pobierania danych. Sprawdź konsolę.</p>`;
      });
  })

  cw2.addEventListener("click", function() {
    //TODO
  })

  cw3.addEventListener("click", function() {
    //TODO
  })

})();
