# 📁 Dossier Images - Hôtel Sossa & Fils

Ce dossier contient toutes les images du site web.

## Structure des dossiers

```
images/
├── rooms/           → Photos des chambres
├── services/        → Photos des services (restaurant, conférence)
├── hero/            → Images des headers/pages
└── icons/           → Icônes personnalisées
```

## 📸 Images recommandées à ajouter

### Chambres (`images/rooms/`)
- `chambre-standard.jpg` - Chambre Standard
- `chambre-confort.jpg` - Chambre Confort
- `chambre-familiale.jpg` - Chambre Familiale
- `suite-premium.jpg` - Suite Premium
- `chambre-twin.jpg` - Chambre Twin
- `chambre-long-sejour.jpg` - Chambre Long Séjour

### Services (`images/services/`)
- `restaurant.jpg` - Restaurant/Bar
- `conference.jpg` - Salle de conférence
- `reception.jpg` - Réception
- `parking.jpg` - Parking

### Hero/Headers (`images/hero/`)
- `hotel-hero.jpg` - Image principale accueil
- `rooms-hero.jpg` - Header page chambres
- `services-hero.jpg` - Header page services
- `contact-hero.jpg` - Header page contact

## 📝 Notes importantes

1. **Format recommandé** : JPG ou WEBP pour les photos
2. **Taille optimale** : 1200-2000px de largeur
3. **Compression** : Compressez les images pour un chargement rapide
4. **Fallback** : Le site utilise actuellement des images Unsplash en attendant vos photos réelles

## 🔄 Remplacer les images Unsplash

Pour remplacer les images temporaires Unsplash par vos propres photos :

1. Ajoutez vos images dans les dossiers correspondants
2. Modifiez les URLs dans les fichiers HTML :
   - Remplacez `https://images.unsplash.com/...` par `images/rooms/votre-image.jpg`

### Exemple :
```html
<!-- Avant -->
<div class="card-img" style="background-image: url('https://images.unsplash.com/photo-...')"></div>

<!-- Après -->
<div class="card-img" style="background-image: url('images/rooms/chambre-standard.jpg')"></div>
```

---

**Contact pour ajouter des images :** hotelsossa.razelowendo@gmail.com
