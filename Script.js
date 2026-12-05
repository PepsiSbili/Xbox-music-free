async function searchMusic() {
  const query = document.getElementById("search").value.trim();
  const results = document.getElementById("results");

  if (!query) {
    results.textContent = "Écris un titre ou un artiste !";
    return;
  }

  results.textContent = "Recherche en cours...";

  try {
    const url = "https://itunes.apple.com/search?term=" + encodeURIComponent(query) + "&entity=song&limit=15";
    const response = await fetch(url);
    const data = await response.json();
    results.innerHTML = "";

    if (!data.results.length) {
      results.textContent = "Aucun résultat trouvé.";
      return;
    }

    data.results.forEach(song => {
      const item = document.createElement("div");
      item.style.cssText = "background:#202820;padding:14px;margin:12px 0;border-radius:12px;display:flex;align-items:center;gap:12px;";
      const cover = document.createElement("img");
      cover.src = song.artworkUrl100;
      cover.width = 60;
      cover.style.borderRadius = "8px";
      const info = document.createElement("div");
      const title = document.createElement("strong");
      title.textContent = song.trackName;
      const artist = document.createElement("p");
      artist.textContent = song.artistName;
      const audio = document.createElement("audio");
      audio.controls = true;
      audio.src = song.previewUrl;
      audio.style.width = "100%";
      info.append(title, artist, audio);
      item.append(cover, info);
      results.append(item);
    });
  } catch (error) {
    results.textContent = "Erreur de connexion. Réessaie.";
  }
}
