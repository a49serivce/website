const grid = document.getElementById('technology-grid');
const filters = document.querySelectorAll('.category-btn');
function displayEquipment(category) {
    filters.forEach(button => {
        const active = button.dataset.category === category;
        button.classList.toggle('category-btn--active', active);
        button.setAttribute('aria-pressed', String(active));
    });
    const items = technologies.filter(item => category === 'all' || item.category === category);
    grid.replaceChildren(...items.map(item => {
        const card = document.createElement('article');
        card.className = 'tech-card';
        const photo = new Image();
        photo.className = 'tech-card__image';
        photo.loading = 'lazy';
        photo.alt = item.name;
        photo.onerror = () => { photo.hidden = true; photo.style.display = 'none'; };
        photo.src = item.image;
        const content = document.createElement('div');
        content.className = 'tech-card__content';
        const header = document.createElement('div');
        header.className = 'tech-card__header';
        const name = document.createElement('h3');
        name.className = 'tech-card__name';
        name.textContent = item.name;
        const type = document.createElement('span');
        type.className = 'tech-card__type';
        type.textContent = item.type;
        const description = document.createElement('p');
        description.className = 'tech-card__description';
        description.textContent = item.description;
        header.append(name, type);
        content.append(header, description);
        card.append(photo, content);
        return card;
    }));
}
filters.forEach(button => button.onclick = () => displayEquipment(button.dataset.category));
displayEquipment('all');
