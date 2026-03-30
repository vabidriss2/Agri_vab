/**
 * AGRI VAB — Data Store
 * Sample products, blog posts, and testimonials
 */

export const sampleProducts = [
    { id: 1, name: 'Pommes Golden', category: 'fruits', price: '3.50', unit: 'per_kg', badge: 'seasonal', image: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=400&h=300&fit=crop', description: 'Pommes Golden fraîches et croquantes, idéales pour la dégustation ou la cuisine.' },
    { id: 2, name: 'Fraises Gariguette', category: 'fruits', price: '5.90', unit: 'per_kg', badge: 'new', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&h=300&fit=crop', description: 'Fraises Gariguette ultra-parfumées, récoltées à maturité chaque matin.' },
    { id: 3, name: 'Cerises Burlat', category: 'fruits', price: '7.50', unit: 'per_kg', badge: 'seasonal', image: 'https://images.unsplash.com/photo-1528821128474-27f963b062bf?w=400&h=300&fit=crop', description: 'Cerises Burlat charnues et sucrées, un délice de début d\'été.' },
    { id: 4, name: 'Tomates Cœur de Bœuf', category: 'vegetables', price: '4.20', unit: 'per_kg', badge: 'organic', image: 'https://images.unsplash.com/photo-1592924357228-91a4daadce55?w=400&h=300&fit=crop', description: 'Tomates anciennes charnues avec très peu de pépins, parfaites en salade.' },
    { id: 5, name: 'Carottes Bio', category: 'vegetables', price: '2.80', unit: 'per_kg', badge: 'organic', image: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&h=300&fit=crop', description: 'Carottes biologiques croquantes et naturellement sucrées.' },
    { id: 6, name: 'Courgettes', category: 'vegetables', price: '3.00', unit: 'per_kg', badge: 'seasonal', image: 'https://images.unsplash.com/photo-1563252722-6434563a2e87?w=400&h=300&fit=crop', description: 'Courgettes tendres, parfaites pour vos ratatouilles et gratins.' },
    { id: 7, name: 'Blé Tendre', category: 'cereals', price: '1.20', unit: 'per_kg', badge: '', image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400&h=300&fit=crop', description: 'Blé tendre de qualité supérieure pour vos farines maison.' },
    { id: 8, name: 'Avoine Complète', category: 'cereals', price: '2.50', unit: 'per_kg', badge: 'organic', image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400&h=300&fit=crop', description: 'Avoine complète biologique, riche en fibres pour vos petits-déjeuners.' },
    { id: 9, name: 'Confiture de Fraises', category: 'transformed', price: '6.50', unit: 'per_jar', badge: 'new', image: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=400&h=300&fit=crop', description: 'Confiture artisanale préparée avec les fruits de notre ferme.' },
    { id: 10, name: 'Miel de Fleurs', category: 'transformed', price: '9.90', unit: 'per_jar', badge: '', image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=400&h=300&fit=crop', description: 'Miel de fleurs sauvages récolté sur nos terres.' },
    { id: 11, name: 'Jus de Pomme', category: 'transformed', price: '4.50', unit: 'per_unit', badge: 'seasonal', image: 'https://images.unsplash.com/photo-1576673442511-7e39b6545c87?w=400&h=300&fit=crop', description: 'Jus de pomme 100% pur fruit, sans sucre ajouté.' },
    { id: 12, name: 'Salade Batavia', category: 'vegetables', price: '1.80', unit: 'per_unit', badge: '', image: 'https://images.unsplash.com/photo-1556801712-76c8eb07bbc9?w=400&h=300&fit=crop', description: 'Salade Batavia fraîche et croquante, récoltée le jour même.' },
];

export const sampleBlogPosts = [
    {
        id: 1,
        title: "La saison des fraises commence !",
        excerpt: "Découvrez nos fraises Gariguette, fraîchement récoltées ce mois-ci. Nos conseils pour les conserver et les savourer au mieux.",
        category: "news",
        date: "2026-03-25",
        author: "Marie Dupont",
        image: "https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=600&h=400&fit=crop"
    },
    {
        id: 2,
        title: "Recette : Tarte aux légumes du jardin",
        excerpt: "Une recette simple et gourmande avec les légumes frais de notre exploitation. Tomates, courgettes et herbes aromatiques du potager.",
        category: "recipes",
        date: "2026-03-18",
        author: "Chef Pierre",
        image: "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=600&h=400&fit=crop"
    },
    {
        id: 3,
        title: "5 astuces pour un potager réussi",
        excerpt: "Nos experts partagent leurs meilleurs conseils pour démarrer et entretenir un potager familial productif toute l'année.",
        category: "tips",
        date: "2026-03-10",
        author: "Jean Martin",
        image: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=400&fit=crop"
    },
    {
        id: 4,
        title: "Nouvel atelier : Fabrication de confitures",
        excerpt: "Rejoignez-nous le 15 avril pour un atelier pratique sur la fabrication artisanale de confitures avec les fruits de saison.",
        category: "news",
        date: "2026-03-05",
        author: "Marie Dupont",
        image: "https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=400&fit=crop"
    },
    {
        id: 5,
        title: "Comment choisir des tomates parfaites",
        excerpt: "Apprenez à reconnaître les tomates à maturité idéale et découvrez les variétés anciennes que nous cultivons.",
        category: "tips",
        date: "2026-02-28",
        author: "Jean Martin",
        image: "https://images.unsplash.com/photo-1592924357228-91a4daadce55?w=600&h=400&fit=crop"
    },
    {
        id: 6,
        title: "Recette : Smoothie aux fruits frais",
        excerpt: "Un smoothie vitaminé avec nos pommes, fraises et une touche de miel maison. La recette parfaite pour un petit-déjeuner énergisant.",
        category: "recipes",
        date: "2026-02-20",
        author: "Chef Pierre",
        image: "https://images.unsplash.com/photo-1505252585461-04db1eb84625?w=600&h=400&fit=crop"
    }
];

export const sampleTestimonials = [
    {
        text: "Des produits d'une fraîcheur incomparable ! Je commande chaque semaine un panier de légumes et je suis toujours émerveillée par la qualité.",
        name: "Sophie L.",
        role: "Cliente fidèle",
        initials: "SL"
    },
    {
        text: "L'atelier fabrication de confitures était fantastique. Mes enfants ont adoré et nous repartons avec des souvenirs inoubliables.",
        name: "famille Martin",
        role: "Atelier famille",
        initials: "FM"
    },
    {
        text: "En tant que restaurateur, la qualité et la régularité de leurs produits sont essentielles. Agri VAB est un partenaire de confiance depuis 5 ans.",
        name: "Pierre D.",
        role: "Chef restaurateur",
        initials: "PD"
    }
];

export const galleryImages = [
    { src: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=600&h=450&fit=crop', category: 'farm', caption: 'Notre exploitation au lever du soleil' },
    { src: 'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=600&h=450&fit=crop', category: 'farm', caption: 'Les champs de blé en été' },
    { src: 'https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=600&h=450&fit=crop', category: 'products', caption: 'Nos pommes Golden' },
    { src: 'https://images.unsplash.com/photo-1592924357228-91a4daadce55?w=600&h=450&fit=crop', category: 'products', caption: 'Tomates cœur de bœuf' },
    { src: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&h=450&fit=crop', category: 'farm', caption: 'Notre potager biologique' },
    { src: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=450&fit=crop', category: 'products', caption: 'Récolte du blé' },
    { src: 'https://images.unsplash.com/photo-1506354666786-959d6d497f1a?w=600&h=450&fit=crop', category: 'events', caption: 'Atelier cuisine à la ferme' },
    { src: 'https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&h=450&fit=crop', category: 'team', caption: 'Notre équipe en action' },
    { src: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=450&fit=crop', category: 'products', caption: 'Notre miel artisanal' },
    { src: 'https://images.unsplash.com/photo-1595508064774-5ff825a66382?w=600&h=450&fit=crop', category: 'events', caption: 'Visite pédagogique' },
    { src: 'https://images.unsplash.com/photo-1563805042-7684c019e1cb?w=600&h=450&fit=crop', category: 'products', caption: 'Confitures maison' },
    { src: 'https://images.unsplash.com/photo-1500076656116-558758c991c1?w=600&h=450&fit=crop', category: 'farm', caption: 'Vue aérienne de la ferme' },
];

/**
 * Get products from localStorage or defaults
 */
export function getProducts() {
    const stored = localStorage.getItem('agri-vab-products');
    return stored ? JSON.parse(stored) : sampleProducts;
}

/**
 * Save products to localStorage
 */
export function saveProducts(products) {
    localStorage.setItem('agri-vab-products', JSON.stringify(products));
}

/**
 * Get blog posts from localStorage or defaults
 */
export function getBlogPosts() {
    const stored = localStorage.getItem('agri-vab-blog');
    return stored ? JSON.parse(stored) : sampleBlogPosts;
}

/**
 * Save blog posts to localStorage
 */
export function saveBlogPosts(posts) {
    localStorage.setItem('agri-vab-blog', JSON.stringify(posts));
}
