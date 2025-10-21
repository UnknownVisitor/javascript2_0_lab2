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

  // === Com2_1.1 & Com2_1.2 ===
  cw1.addEventListener("click", function() {
    answer.innerHTML = '<h1>Loading...</h1>';

    const fetchPromise = fetch('https://jsonplaceholder.typicode.com/posts').then(res => res.json());
    const delayPromise = new Promise(resolve => setTimeout(resolve, 1500));

    Promise.all([fetchPromise, delayPromise])
      .then(([posts]) => {
        // Generowanie treści HTML (Com2_1.1)
        let htmlContent = '<h2>Wszystkie posty (z Loading)</h2><ul>';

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

        // 2. Usunięcie "Loading..." i wyświetlenie zawartości
        answer.innerHTML = htmlContent;
      })
      .catch(error => {
        console.error('Błąd podczas pobierania danych:', error);
        // W przypadku błędu, "Loading..." znika, zastąpione komunikatem o błędzie.
        answer.innerHTML = `<p style="color: red;">Błąd podczas ładowania danych. Spróbuj ponownie.</p>`;
      });
  })

  cw2.addEventListener("click", function() {
    //TODO
  })

  cw3.addEventListener("click", function() {
    //TODO
  })

})();
