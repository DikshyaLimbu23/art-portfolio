(async () => {
  const box = document.getElementById("my-gallery"), { url, key } = window.ART;
  box.style.cssText = "display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px";
  try {
    const res = await fetch(url + "/rest/v1/works?select=*&order=created_at.desc", { headers: { apikey: key } });
    if (!res.ok) throw new Error(res.status);
    const rows = await res.json();
    if (!rows.length) box.textContent = "No artwork yet.";
    for (const w of rows) {
      const fig = document.createElement("figure"), a = document.createElement("a"),
        img = new Image(), cap = document.createElement("figcaption");
      fig.style.margin = 0;
      a.href = img.src = url + "/storage/v1/object/public/art/" + w.path;
      a.target = "_blank"; img.alt = w.title; img.loading = "lazy";
      img.style.cssText = "width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:16px";
      cap.textContent = w.title + " (" + w.type + ")";
      a.append(img); fig.append(a, cap); box.append(fig);
    }
  } catch (e) { box.textContent = "The gallery couldn’t load. Please try again later."; }
})();
