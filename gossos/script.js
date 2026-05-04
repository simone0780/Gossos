const breeds = [
    {
        id: 1,
        name: "Labrador Retriever",
        size: "large",
        origin: "Canadá",
        lifespan: "10-12 años",
        temperament: "Amigable, Activo, Cariñoso",
        tags: ["Familiar", "Activo", "Entrenable"],
        image: "https://images.unsplash.com/photo-1579213838058-5d76a4a8e341?w=600&h=400&fit=crop",
        description: "El Labrador Retriever es una de las razas más populares del mundo. Conocido por su naturaleza amigable y su inteligencia excepcional, es perfecto como perro de familia, perro guía y de rescate.",
        care: [
            "Ejercicio diario de al menos 1 hora para mantener su energía bajo control",
            "Cepillado semanal para controlar la caída de pelo abundante",
            "Control de peso estricto, ya que tienden a la obesidad",
            "Revisiones veterinarias regulares para detectar displasia de cadera",
            "Baño mensual o cuando sea necesario con champú suave"
        ]
    },
    {
        id: 2,
        name: "Pastor Alemán",
        size: "large",
        origin: "Alemania",
        lifespan: "9-13 años",
        temperament: "Valiente, Leal, Inteligente",
        tags: ["Trabajo", "Protección", "Leal"],
        image: "https://images.unsplash.com/photo-1589941013453-ec89f33b5e95?w=600&h=400&fit=crop",
        description: "El Pastor Alemán es un perro versátil e inteligente, ampliamente utilizado en policía, ejército y como perro de servicio. Su lealtad y capacidad de aprendizaje lo hacen excepcional.",
        care: [
            "Ejercicio intenso diario de 1-2 horas incluyendo actividades mentales",
            "Cepillado frecuente, especialmente durante las épocas de muda",
            "Socialización temprana para evitar comportamientos temerosos",
            "Entrenamiento constante para mantener su estimulación mental",
            "Revisiones de cadera y codos periódicas por predisposición genética"
        ]
    },
    {
        id: 3,
        name: "Golden Retriever",
        size: "large",
        origin: "Escocia",
        lifespan: "10-12 años",
        temperament: "Confiable, Dulce, Amigable",
        tags: ["Familiar", "Terapia", "Natación"],
        image: "https://images.unsplash.com/photo-1633722715463-d30f4f325e25?w=600&h=400&fit=crop",
        description: "El Golden Retriever es conocido por su temperamento dulce y confiable. Es excelente con niños, se adapta fácilmente y destaca como perro de terapia y asistencia.",
        care: [
            "Cepillado diario o al menos 3-4 veces por semana por su doble capa de pelo",
            "Ejercicio moderado diario como paseos y juegos de búsqueda",
            "Revisión y limpieza regular de orejas para prevenir infecciones",
            "Control de alimentación para evitar el sobrepeso",
            "Baño cada 4-6 semanas con productos específicos para su tipo de pelo"
        ]
    },
    {
        id: 4,
        name: "Bulldog Francés",
        size: "small",
        origin: "Francia",
        lifespan: "10-12 años",
        temperament: "Juguetón, Adaptable, Cariñoso",
        tags: ["Apartamento", "Compañía", "Tranquilo"],
        image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=600&h=400&fit=crop",
        description: "El Bulldog Francés es un perro compacto y musculoso con una personalidad encantadora. Ideal para apartamentos, es cariñoso y se adapta perfectamente a la vida urbana.",
        care: [
            "Limpiar los pliegues faciales diariamente para evitar infecciones",
            "Evitar ejercicio intenso en climas calurosos por su dificultad respiratoria",
            "Paseos cortos y frecuentes en lugar de ejercicio prolongado",
            "Control de peso estricto, son propensos a la obesidad",
            "No exponer a temperaturas extremas ni dejarlos en coches"
        ]
    },
    {
        id: 5,
        name: "Pastor Australiano",
        size: "medium",
        origin: "Australia",
        lifespan: "12-15 años",
        temperament: "Inteligente, Enérgico, Trabajador",
        tags: ["Pastoreo", "Agility", "Activo"],
        image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=600&h=400&fit=crop",
        description: "El Pastor Australiano es un perro de trabajo incansable con una inteligencia extraordinaria. Destaca en agility, pastoreo y deportes caninos que desafían su mente y cuerpo.",
        care: [
            "Ejercicio vigoroso diario de mínimo 1-2 horas",
            "Cepillado semanal, más frecuente durante la muda estacional",
            "Estimulación mental constante con juegos y entrenamiento",
            "Ideal para hogares con espacio amplio y estilo de vida activo",
            "Revisiones oculares periódicas por predisposición a problemas de vista"
        ]
    },
    {
        id: 6,
        name: "Caniche (Poodle)",
        size: "medium",
        origin: "Francia",
        lifespan: "12-15 años",
        temperament: "Inteligente, Elegante, Activo",
        tags: ["Hipoalergénico", "Elegante", "Entrenable"],
        image: "https://images.unsplash.com/photo-1616149562385-1a8a07f69091?w=600&h=400&fit=crop",
        description: "El Caniche es una de las razas más inteligentes y versátiles. Su pelo hipoalergénico lo hace ideal para personas con alergias, y su elegancia lo hace destacar en exposiciones.",
        care: [
            "Cepillado diario para evitar nudos en su pelo rizado",
            "Corte de pelo profesional cada 4-6 semanas",
            "Limpieza regular de oídos por su predisposición a infecciones",
            "Ejercicio diario moderado incluyendo juegos y paseos",
            "Baño mensual con champú específico para mantener su pelaje"
        ]
    },
    {
        id: 7,
        name: "Beagle",
        size: "small",
        origin: "Inglaterra",
        lifespan: "12-15 años",
        temperament: "Curioso, Amigable, Determinado",
        tags: ["Rastreo", "Familiar", "Aventurero"],
        image: "https://images.unsplash.com/photo-1505628346881-b72b27e84530?w=600&h=400&fit=crop",
        description: "El Beagle es un perro de rastreo con un olfato excepcional y una personalidad alegre. Su tamaño compacto y naturaleza amigable lo hacen un compañero ideal para familias.",
        care: [
            "Ejercicio diario de al menos 1 hora con oportunidades para olfatear",
            "Control de alimentación estricto, son muy glotones",
            "Paseos siempre con correa por su tendencia a seguir rastros",
            "Limpieza regular de orejas largas para evitar infecciones",
            "Cepillado semanal para mantener su pelaje corto y sano"
        ]
    },
    {
        id: 8,
        name: "Rottweiler",
        size: "large",
        origin: "Alemania",
        lifespan: "8-10 años",
        temperament: "Protector, Confiado, Valiente",
        tags: ["Guardián", "Fuerza", "Lealtad"],
        image: "https://images.unsplash.com/photo-1567752881298-894bb81f9379?w=600&h=400&fit=crop",
        description: "El Rottweiler es un perro poderoso y seguro de sí mismo, con un instinto protector natural. Con un entrenamiento adecuado, es un compañero leal y devoto para su familia.",
        care: [
            "Socialización temprana y extensiva desde cachorro",
            "Entrenamiento firme y consistente con refuerzo positivo",
            "Ejercicio diario moderado de 45-60 minutos",
            "Cepillado semanal de su pelo corto",
            "Revisiones veterinarias regulares para cadera y corazón"
        ]
    },
    {
        id: 9,
        name: "Dachshund (Salchicha)",
        size: "small",
        origin: "Alemania",
        lifespan: "12-16 años",
        temperament: "Valiente, Curioso, Vivaz",
        tags: ["Caza", "Apartamento", "Carácter"],
        image: "https://images.unsplash.com/photo-1612195583950-b8fd34087093?w=600&h=400&fit=crop",
        description: "El Dachshund, conocido como perro salchicha, es valiente y tenaz a pesar de su pequeño tamaño. Originalmente criado para cazar tejones, mantiene un espíritu aventurero.",
        care: [
            "Evitar saltos y escaleras para proteger su columna vertebral",
            "Control de peso estricto para prevenir problemas de espalda",
            "Paseos diarios moderados sin excesivo ejercicio",
            "Cepillado según el tipo de pelo: corto, largo o duro",
            "Uso de arnés en lugar de collar para proteger el cuello"
        ]
    },
    {
        id: 10,
        name: "Boxer",
        size: "large",
        origin: "Alemania",
        lifespan: "10-12 años",
        temperament: "Juguetón, Energético, Leal",
        tags: ["Familiar", "Protector", "Activo"],
        image: "https://images.unsplash.com/photo-1534368786749-b63e05c9171a?w=600&h=400&fit=crop",
        description: "El Boxer es un perro atlético y enérgico con un corazón enorme. Su naturaleza juguetona y lealtad lo convierten en un excelente perro familiar y protector.",
        care: [
            "Ejercicio diario vigoroso de al menos 1 hora",
            "Evitar ejercicio intenso en clima caliente por su hocico corto",
            "Limpieza regular de los pliegues de la cara",
            "Cepillado semanal de su pelo corto",
            "Revisiones cardíacas periódicas por predisposición genética"
        ]
    },
    {
        id: 11,
        name: "Husky Siberiano",
        size: "large",
        origin: "Rusia",
        lifespan: "12-14 años",
        temperament: "Independiente, Enérgico, Amigable",
        tags: ["Nieve", "Resistencia", "Trabajo en equipo"],
        image: "https://images.unsplash.com/photo-1605568427561-40dd23c2acea?w=600&h=400&fit=crop",
        description: "El Husky Siberiano es un perro de trineo con una resistencia increíble y una belleza impresionante. Su carácter independiente y energía inagotable requieren un dueño experimentado.",
        care: [
            "Ejercicio intenso diario de mínimo 1-2 horas",
            "Cepillado diario durante las épocas de muda (2 veces al año)",
            "Espacio amplio seguro, son expertos escapistas",
            "No apto para climas cálidos sin medidas especiales de refrigeración",
            "Cepillado semanal regular fuera de época de muda"
        ]
    },
    {
        id: 12,
        name: "Chihuahua",
        size: "small",
        origin: "México",
        lifespan: "14-16 años",
        temperament: "Vivaz, Valiente, Devoto",
        tags: ["Miniatura", "Compañía", "Valiente"],
        image: "https://images.unsplash.com/photo-1560807707-8cc77767d783?w=600&h=400&fit=crop",
        description: "El Chihuahua es la raza más pequeña del mundo pero con una personalidad gigante. A pesar de su tamaño, es valiente, devoto y forma un vínculo muy fuerte con su dueño.",
        care: [
            "Protección del frío con ropa en climas fríos",
            "Socialización temprana para evitar timidez o agresividad",
            "Paseos cortos pero frecuentes diariamente",
            "Cepillado suave semanal según el tipo de pelo",
            "Cuidado dental regular por predisposición a problemas dentales"
        ]
    },
    {
        id: 13,
        name: "Border Collie",
        size: "medium",
        origin: "Reino Unido",
        lifespan: "12-15 años",
        temperament: "Inteligente, Ágil, Trabajador",
        tags: ["Pastoreo", "Inteligencia", "Deporte"],
        image: "https://images.unsplash.com/photo-1503220317375-aaad61436b1b?w=600&h=400&fit=crop",
        description: "El Border Collie es considerado el perro más inteligente del mundo. Su capacidad de aprendizaje y energía lo hacen imbatible en deportes caninos y tareas de pastoreo.",
        care: [
            "Ejercicio intenso y estimulación mental diaria obligatoria",
            "Cepillado 2-3 veces por semana, más en época de muda",
            "Actividades de agility, obediencia o pastoreo para canalizar energía",
            "No recomendado para propietarios primerizos o sedentarios",
            "Revisiones oculares anuales por predisposición a enfermedades"
        ]
    },
    {
        id: 14,
        name: "Corgi Galés",
        size: "small",
        origin: "Gales",
        lifespan: "12-15 años",
        temperament: "Alegre, Inteligente, Valiente",
        tags: ["Pastoreo", "Real", "Divertido"],
        image: "https://images.unsplash.com/photo-1597633425046-08f5110420b5?w=600&h=400&fit=crop",
        description: "El Corgi Galés es un perro pastor de patas cortas y personalidad enorme. Famoso por ser la raza favorita de la Reina Isabel II, es alegre, inteligente y muy cariñoso.",
        care: [
            "Cepillado frecuente por su doble capa de pelo abundante",
            "Control de peso estricto por su predisposición a la obesidad",
            "Ejercicio diario moderado evitando saltos excesivos",
            "Evitar escaleras frecuentes por su espalda larga",
            "Cuidado dental regular y revisiones veterinarias periódicas"
        ]
    },
    {
        id: 15,
        name: "Gran Danés",
        size: "large",
        origin: "Alemania",
        lifespan: "7-10 años",
        temperament: "Gentil, Paciente, Noble",
        tags: ["Gigante", "Gentil", "Elegante"],
        image: "https://images.unsplash.com/photo-1615497001839-b0a0eac3274c?w=600&h=400&fit=crop",
        description: "El Gran Danés es el gigante gentil del mundo canino. A pesar de su imponente tamaño, es increíblemente cariñoso, paciente y se lleva maravillosamente bien con niños.",
        care: [
            "Alimentación controlada en cachorro para evitar crecimiento acelerado",
            "Ejercicio moderado diario evitando saltos en cachorros",
            "Espacio amplio adecuado para su tamaño",
            "Revisiones cardíacas y de cadera regulares",
            "Ropa de abrigo en climas fríos por su pelo corto"
        ]
    },
    {
        id: 16,
        name: "Doberman",
        size: "large",
        origin: "Alemania",
        lifespan: "10-12 años",
        temperament: "Leal, Vigilante, Inteligente",
        tags: ["Guardián", "Elegante", "Deportivo"],
        image: "https://images.unsplash.com/photo-1617043786397-f973d23a7825?w=600&h=400&fit=crop",
        description: "El Doberman es un perro elegante y atlético con habilidades excepcionales de guardia. Su lealtad y capacidad de aprendizaje lo hacen uno de los perros de protección más respetados.",
        care: [
            "Ejercicio diario intenso de al menos 1 hora",
            "Entrenamiento consistente y socialización desde cachorro",
            "Cepillado semanal de su pelo corto",
            "Protección contra el frío con abrigo en invierno",
            "Revisiones cardíacas anuales por cardiomiopatía dilatada"
        ]
    },
    {
        id: 17,
        name: "Dálmata",
        size: "large",
        origin: "Croacia",
        lifespan: "11-13 años",
        temperament: "Activo, Inteligente, Juguetón",
        tags: ["Resistencia", "Único", "Familiar"],
        image: "https://images.unsplash.com/photo-1563889958749-6253d11e20a1?w=600&h=400&fit=crop",
        description: "El Dálmata es inconfundible con su pelaje blanco con manchas negras. Es un perro activo y resistente, originalmente criado para acompañar carruajes, con gran energía y personalidad.",
        care: [
            "Ejercicio diario abundante de al menos 1-2 horas",
            "Dieta baja en purinas para prevenir cálculos urinarios",
            "Abundante agua fresca disponible siempre",
            "Cepillado semanal para controlar la caída de pelo",
            "Revisiones de audición, predisposición a sordera congénita"
        ]
    },
    {
        id: 18,
        name: "Samoyedo",
        size: "large",
        origin: "Rusia (Siberia)",
        lifespan: "12-14 años",
        temperament: "Amigable, Gentil, Adaptable",
        tags: ["Nieve", "Sonriente", "Compañía"],
        image: "https://images.unsplash.com/photo-1586671267731-da2cf38f8021?w=600&h=400&fit=crop",
        description: "El Samoyedo es conocido por su característica sonrisa y su magnífico pelaje blanco. Originario de Siberia, es un perro amigable, gentil que adora la compañía humana.",
        care: [
            "Cepillado diario para mantener su denso pelaje blanco",
            "Baño cada 4-6 semanas con productos blanqueadores",
            "Ejercicio diario moderado adaptado al clima",
            "Evitar climas muy cálidos por su grueso pelaje",
            "Limpieza regular de la zona facial para evitar manchas"
        ]
    },
    {
        id: 19,
        name: "Shiba Inu",
        size: "small",
        origin: "Japón",
        lifespan: "13-16 años",
        temperament: "Independiente, Alerta, Fiel",
        tags: ["Japonés", "Independiente", "Fox-like"],
        image: "https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop",
        description: "El Shiba Inu es una raza japonesa antigua con apariencia de zorro y personalidad independiente. Es limpio, alerta y forma vínculos fuertes aunque mantiene su carácter independiente.",
        care: [
            "Cepillado semanal, diario durante las épocas de muda",
            "Socialización temprana para manejar su temperamento terco",
            "Ejercicio diario moderado con correa por su instinto de fuga",
            "Son limpios por naturaleza, baño solo cuando sea necesario",
            "Entrenamiento con paciencia usando refuerzo positivo"
        ]
    },
    {
        id: 20,
        name: "Akita Inu",
        size: "large",
        origin: "Japón",
        lifespan: "10-13 años",
        temperament: "Digno, Leal, Valiente",
        tags: ["Japonés", "Protector", "Noble"],
        image: "https://images.unsplash.com/photo-1576082784372-05c4e3b9a38e?w=600&h=400&fit=crop",
        description: "El Akita Inu es un perro noble y majestuoso de origen japonés, símbolo de lealtad y devoción. Es reservado con extraños pero increíblemente devoto con su familia.",
        care: [
            "Socialización extensiva desde cachorro con personas y otros perros",
            "Cepillado semanal, más frecuente durante muda estacional",
            "Ejercicio diario moderado con correa por su fuerte instinto",
            "Entrenamiento firme pero respetuoso con refuerzo positivo",
            "Revisiones veterinarias regulares para cadera y tiroides"
        ]
    }
];

// DOM Elements
const breedsGrid = document.getElementById('breedsGrid');
const searchInput = document.getElementById('searchInput');
const noResults = document.getElementById('noResults');
const modalOverlay = document.getElementById('modalOverlay');
const modalClose = document.getElementById('modalClose');
const breedCount = document.getElementById('breedCount');
const filterBtns = document.querySelectorAll('.filter-btn');

let currentFilter = 'all';

// Initialize
function init() {
    renderBreeds(breeds);
    breedCount.textContent = breeds.length;
    setupEventListeners();
}

// Render breed cards
function renderBreeds(breedsToRender) {
    breedsGrid.innerHTML = '';

    if (breedsToRender.length === 0) {
        noResults.classList.add('show');
        return;
    }

    noResults.classList.remove('show');

    breedsToRender.forEach((breed, index) => {
        const card = document.createElement('div');
        card.className = 'breed-card';
        card.style.animationDelay = `${index * 0.05}s`;
        card.onclick = () => openModal(breed);

        card.innerHTML = `
            <div class="card-image">
                <img src="${breed.image}" alt="${breed.name}" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1548199973-03cce0bbc87b?w=600&h=400&fit=crop'">
                <span class="card-size-badge ${breed.size}">${getSizeLabel(breed.size)}</span>
            </div>
            <div class="card-content">
                <h3>${breed.name}</h3>
                <div class="card-origin">
                    <span>📍</span>
                    <span>${breed.origin}</span>
                </div>
                <p class="card-description">${breed.description}</p>
                <div class="card-tags">
                    ${breed.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('')}
                </div>
                <div class="card-footer">
                    <span class="card-lifespan">
                        <span>💝</span>
                        <span>${breed.lifespan}</span>
                    </span>
                    <button class="card-btn">Ver más</button>
                </div>
            </div>
        `;

        breedsGrid.appendChild(card);
    });
}

// Get size label
function getSizeLabel(size) {
    const labels = {
        small: 'Pequeño',
        medium: 'Mediano',
        large: 'Grande'
    };
    return labels[size] || size;
}

// Open modal
function openModal(breed) {
    document.getElementById('modalImage').src = breed.image;
    document.getElementById('modalImage').alt = breed.name;
    document.getElementById('modalTitle').textContent = breed.name;
    document.getElementById('modalDescription').textContent = breed.description;
    document.getElementById('modalSize').textContent = getSizeLabel(breed.size);
    document.getElementById('modalLifespan').textContent = breed.lifespan;
    document.getElementById('modalTemperament').textContent = breed.temperament;
    document.getElementById('modalOrigin').textContent = breed.origin;

    const tagsContainer = document.getElementById('modalTags');
    tagsContainer.innerHTML = breed.tags.map(tag => `<span class="card-tag">${tag}</span>`).join('');

    const careList = document.getElementById('modalCare');
    careList.innerHTML = breed.care.map(item => `<li>${item}</li>`).join('');

    modalOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// Close modal
function closeModal() {
    modalOverlay.classList.remove('active');
    document.body.style.overflow = '';
}

// Filter and search
function filterBreeds() {
    const searchTerm = searchInput.value.toLowerCase().trim();

    let filtered = breeds;

    if (currentFilter !== 'all') {
        filtered = filtered.filter(breed => breed.size === currentFilter);
    }

    if (searchTerm) {
        filtered = filtered.filter(breed =>
            breed.name.toLowerCase().includes(searchTerm) ||
            breed.description.toLowerCase().includes(searchTerm) ||
            breed.origin.toLowerCase().includes(searchTerm) ||
            breed.tags.some(tag => tag.toLowerCase().includes(searchTerm)) ||
            breed.temperament.toLowerCase().includes(searchTerm)
        );
    }

    renderBreeds(filtered);
}

// Setup event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', filterBreeds);

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            currentFilter = btn.dataset.filter;
            filterBreeds();
        });
    });

    modalClose.addEventListener('click', closeModal);
    modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeModal();
    });
}

// Start
init();
