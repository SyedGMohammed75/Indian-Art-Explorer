const locations = [
  {
    name: "Ajanta Caves", state: "Maharashtra", period: "Ancient",
    category: "Painting & Sculpture", lat: 20.5519, lng: 75.7033,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Ajanta_Caves,_India.jpg",
    summary: "Buddhist cave complex renowned for murals, sculpture and rock-cut architecture.",
    context: "Ajanta preserves a major tradition of Buddhist visual culture, including narrative paintings associated with Jataka stories and images of bodhisattvas."
  },
  {
    name: "Sanchi", state: "Madhya Pradesh", period: "Ancient",
    category: "Architecture", lat: 23.4793, lng: 77.7397,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Sanchi_Stupa_1.jpg",
    summary: "A major Buddhist site known for its stupa and elaborately carved gateways.",
    context: "Sanchi developed over several centuries and became an important center of Buddhist architecture and sculptural storytelling."
  },
  {
    name: "Ellora Caves", state: "Maharashtra", period: "Ancient",
    category: "Architecture & Sculpture", lat: 20.0268, lng: 75.1793,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Kailasa_Temple,_Ellora.jpg",
    summary: "Monumental rock-cut complex representing Buddhist, Hindu and Jain traditions.",
    context: "Ellora demonstrates how multiple religious traditions contributed to India's monumental rock-cut artistic heritage."
  },
  {
    name: "Mamallapuram", state: "Tamil Nadu", period: "Medieval",
    category: "Architecture & Sculpture", lat: 12.6269, lng: 80.1927,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shore_Temple_-_Mamallapuram_-_Tamil_Nadu_-_India.jpg",
    summary: "Pallava-era monuments famous for rock-cut and structural temple architecture.",
    context: "The monuments of Mamallapuram show the Pallava contribution to South Indian temple design, relief sculpture and monumental stone carving."
  },
  {
    name: "Khajuraho", state: "Madhya Pradesh", period: "Medieval",
    category: "Temple Sculpture", lat: 24.8318, lng: 79.9199,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Khajuraho_Group_of_Monuments_3.jpg",
    summary: "Chandela-era temple group celebrated for its architectural sculpture.",
    context: "Khajuraho's temples combine architectural planning with extensive sculptural programs depicting deities, musicians, dancers and scenes of life."
  },
  {
    name: "Konark", state: "Odisha", period: "Medieval",
    category: "Architecture & Sculpture", lat: 19.8876, lng: 86.0945,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Konark_Sun_Temple.jpg",
    summary: "13th-century Sun Temple celebrated for its monumental stone carving.",
    context: "The Sun Temple at Konark is a landmark of Kalinga architecture, designed as a monumental chariot associated with the solar deity."
  },
  {
    name: "Hampi", state: "Karnataka", period: "Medieval",
    category: "Architecture", lat: 15.3350, lng: 76.4600,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Vittala_Temple,_Hampi.jpg",
    summary: "Former Vijayanagara capital filled with monumental temples and urban architecture.",
    context: "Hampi reflects the artistic and architectural ambitions of the Vijayanagara Empire, with temples, bazaars, gateways and sculpted monuments."
  },
  {
    name: "Thanjavur", state: "Tamil Nadu", period: "Medieval",
    category: "Painting & Architecture", lat: 10.7870, lng: 79.1378,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Brihadeeswarar_Temple,_Thanjavur.jpg",
    summary: "A major center of Chola temple art and the later Tanjore painting tradition.",
    context: "Thanjavur connects the monumental Chola tradition with later courtly and devotional painting practices."
  },
  {
    name: "Madhubani", state: "Bihar", period: "Folk",
    category: "Folk Painting", lat: 26.3470, lng: 86.0710,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Madhubani_Painting.jpg",
    summary: "Region associated with Mithila painting, known for dense patterns and narrative imagery.",
    context: "Mithila painting has deep roots in domestic and ritual practices and later became widely recognized as a major Indian folk-art tradition."
  },
  {
    name: "Puri", state: "Odisha", period: "Folk",
    category: "Pattachitra", lat: 19.8135, lng: 85.8312,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pattachitra_painting.jpg",
    summary: "Important center associated with the Pattachitra tradition of Odisha.",
    context: "Pattachitra is known for detailed line work, decorative borders and devotional narratives, especially those connected with the Jagannath tradition."
  },
  {
    name: "Kolkata", state: "West Bengal", period: "Modern",
    category: "Modern Painting", lat: 22.5726, lng: 88.3639,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Abanindranath_Tagore.jpg",
    summary: "A major center of the Bengal School and modern Indian artistic debate.",
    context: "Artists associated with the Bengal School explored Indian visual traditions while responding to colonial academic art and changing ideas of national identity."
  },
  {
    name: "Santiniketan", state: "West Bengal", period: "Modern",
    category: "Modern Art", lat: 23.6810, lng: 87.6830,
    image: "https://commons.wikimedia.org/wiki/Special:FilePath/Santiniketan_Visva-Bharati.jpg",
    summary: "Important 20th-century center for experimental and modern Indian art.",
    context: "The art community at Santiniketan encouraged engagement with nature, Indian traditions and international modernism, shaping a distinctive approach to modern Indian art."
  }
];

const map = L.map("map", { scrollWheelZoom: true }).setView([22.5, 79.5], 5);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

const layer = L.layerGroup().addTo(map);
let activeFilter = "All";
let query = "";
const list = document.getElementById("locationList");
const count = document.getElementById("resultCount");

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[c]));
}

function popupHTML(x) {
  return `
    <div class="popup">
      <img src="${x.image}" alt="${escapeHtml(x.name)}" onerror="this.style.display='none'">
      <div class="meta">${x.period} • ${escapeHtml(x.category)}</div>
      <h3>${escapeHtml(x.name)}</h3>
      <strong>${escapeHtml(x.state)}</strong>
      <p>${escapeHtml(x.context)}</p>
    </div>`;
}

function render() {
  layer.clearLayers();
  list.innerHTML = "";
  const filtered = locations.filter(x => {
    const filterMatch = activeFilter === "All" || x.period === activeFilter;
    const text = `${x.name} ${x.state} ${x.category} ${x.context}`.toLowerCase();
    return filterMatch && text.includes(query.toLowerCase());
  });
  count.textContent = `${filtered.length} location${filtered.length === 1 ? "" : "s"}`;

  filtered.forEach(x => {
    const marker = L.marker([x.lat, x.lng]).addTo(layer);
    marker.bindPopup(popupHTML(x), {maxWidth: 340});
    marker.on("click", () => selectCard(x.name, false));

    const card = document.createElement("article");
    card.className = "location-card";
    card.dataset.name = x.name;
    card.innerHTML = `<span class="tag">${escapeHtml(x.period)} • ${escapeHtml(x.category)}</span>
      <h3>${escapeHtml(x.name)}</h3><strong>${escapeHtml(x.state)}</strong>
      <p>${escapeHtml(x.summary)}</p>`;
    card.addEventListener("click", () => {
      map.setView([x.lat, x.lng], 8, {animate:true});
      marker.openPopup();
      selectCard(x.name, false);
    });
    list.appendChild(card);
  });
}

function selectCard(name, scroll = true) {
  document.querySelectorAll(".location-card").forEach(c => c.classList.toggle("selected", c.dataset.name === name));
  if (scroll) {
    const el = document.querySelector(`[data-name="${CSS.escape(name)}"]`);
    if (el) el.scrollIntoView({behavior:"smooth", block:"nearest"});
  }
}

document.querySelectorAll(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    render();
  });
});

document.getElementById("search").addEventListener("input", e => {
  query = e.target.value.trim();
  render();
});

document.getElementById("resetBtn").addEventListener("click", () => {
  query = "";
  activeFilter = "All";
  document.getElementById("search").value = "";
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b.dataset.filter === "All"));
  map.setView([22.5, 79.5], 5);
  render();
});

render();
