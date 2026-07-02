const ARSAN_DEFAULTS = {
  products: [
    {
      id: "film-etirable",
      name: "Film etirable",
      category: "Film etirable",
      image: "assets/film-etirable.png",
      short: "Film manuel et machine pour stabiliser les palettes et proteger les marchandises pendant le transport.",
      description: "Film etirable transparent concu pour le conditionnement professionnel, la palettisation et la protection des charges. Disponible selon vos besoins en usage manuel ou machine.",
      uses: ["Palettisation", "Protection logistique", "Stockage industriel"],
      meta: "Film etirable en Tunisie pour emballage industriel, palettisation et protection logistique."
    },
    {
      id: "film-etirable-noir",
      name: "Film etirable noir",
      category: "Film etirable",
      image: "assets/film-noir.png",
      short: "Solution opaque pour securiser, proteger et masquer les produits sensibles ou a forte valeur.",
      description: "Film etirable noir adapte aux expeditions B2B qui demandent discretion, maintien et resistance. Il limite la visibilite du contenu tout en renforcant la stabilite des palettes.",
      uses: ["Confidentialite des palettes", "Transport longue distance", "Protection anti-poussiere"],
      meta: "Film etirable noir Tunisie pour palettes confidentielles et emballage industriel."
    },
    {
      id: "ruban-adhesif-emballage",
      name: "Ruban adhesif d'emballage",
      category: "Ruban adhesif",
      image: "assets/adhesif-emballage.png",
      short: "Ruban adhesif robuste pour fermeture de cartons, preparation de commandes et emballage quotidien.",
      description: "Rubans adhesifs pour sceller les cartons et colis avec une bonne adherence. Une solution essentielle pour les ateliers, entrepots et services logistiques.",
      uses: ["Fermeture carton", "Expedition", "Preparation de commandes"],
      meta: "Ruban adhesif emballage Tunisie pour cartons, colis et operations logistiques."
    },
    {
      id: "ruban-adhesif-couleur",
      name: "Ruban adhesif couleur",
      category: "Ruban adhesif",
      image: "assets/ruban-couleur.png",
      short: "Rubans couleur pour identification rapide, marquage de flux et organisation en entrepot.",
      description: "Ruban adhesif disponible en plusieurs couleurs pour faciliter le reperage, le codage et la separation des produits ou zones de stockage.",
      uses: ["Identification", "Marquage logistique", "Conditionnement"],
      meta: "Ruban adhesif couleur Tunisie pour marquage, tri et emballage professionnel."
    },
    {
      id: "ruban-masquage",
      name: "Ruban de masquage",
      category: "Ruban adhesif",
      image: "assets/ruban-masquage.png",
      short: "Ruban papier pour travaux de masquage, protection de surfaces et applications industrielles legeres.",
      description: "Ruban de masquage pratique pour proteger, separer ou maintenir pendant les operations de production, peinture ou finition.",
      uses: ["Masquage", "Finition", "Protection temporaire"],
      meta: "Ruban de masquage Tunisie pour industrie, peinture et protection de surfaces."
    },
    {
      id: "feuillard-polyester",
      name: "Feuillard polyester",
      category: "Feuillard",
      image: "assets/feuillard-polyester.png",
      short: "Feuillard resistant pour cerclage de palettes, cartons lourds et marchandises industrielles.",
      description: "Feuillard polyester concu pour maintenir les charges pendant la manutention et le transport. Il apporte une excellente resistance pour les emballages professionnels.",
      uses: ["Cerclage palette", "Maintien de charges", "Transport industriel"],
      meta: "Feuillard polyester Tunisie pour cerclage industriel et emballage professionnel."
    },
    {
      id: "feuillard-vert",
      name: "Feuillard vert",
      category: "Feuillard",
      image: "assets/feuillard-vert.png",
      short: "Feuillard pour cerclage visible et fiable des colis, lots et palettes.",
      description: "Solution de cerclage destinee aux entreprises qui veulent securiser les produits avant stockage ou expedition.",
      uses: ["Cerclage colis", "Securisation palette", "Entrepot"],
      meta: "Feuillard vert Tunisie pour emballage, cerclage et logistique."
    },
    {
      id: "chapes-cerclage",
      name: "Chapes de cerclage",
      category: "Chapes",
      image: "assets/chapes.png",
      short: "Accessoires de fermeture pour feuillard, utiles dans les operations de cerclage manuel.",
      description: "Chapes metalliques pour verrouiller le feuillard lors du cerclage. Elles aident a obtenir une fermeture fiable et propre.",
      uses: ["Fermeture feuillard", "Cerclage manuel", "Preparation expedition"],
      meta: "Chapes de cerclage Tunisie pour feuillard et emballage industriel."
    },
    {
      id: "corniere-protection",
      name: "Corniere de protection",
      category: "Protection",
      image: "assets/corniere-protection.png",
      short: "Protection d'angles pour cartons, palettes et produits fragiles soumis au cerclage.",
      description: "Cornieres de protection pour reduire les dommages sur les coins, renforcer les emballages et proteger les produits pendant la manutention.",
      uses: ["Protection d'angles", "Renfort carton", "Cerclage palette"],
      meta: "Corniere de protection Tunisie pour emballage carton et protection logistique."
    },
    {
      id: "film-bulles",
      name: "Film a bulles",
      category: "Protection",
      image: "assets/film-bulles.png",
      short: "Protection amortissante pour marchandises fragiles, pieces industrielles et expedition.",
      description: "Film a bulles pour emballer les produits sensibles aux chocs et limiter les risques durant le transport.",
      uses: ["Protection anti-choc", "Expedition fragile", "Calage"],
      meta: "Film a bulles Tunisie pour protection, calage et emballage fragile."
    },
    {
      id: "derouleur-film",
      name: "Derouleur film etirable",
      category: "Accessoires",
      image: "assets/derouleur-film.png",
      short: "Accessoire pratique pour appliquer le film etirable plus vite et plus regulierement.",
      description: "Derouleur manuel pour faciliter l'emballage des palettes et reduire la fatigue des operateurs.",
      uses: ["Application film", "Gain de temps", "Atelier logistique"],
      meta: "Derouleur film etirable Tunisie pour palettisation et emballage professionnel."
    }
  ],
  posts: [
    {
      id: "emballage-carton-tunisie",
      title: "Comment choisir un emballage carton professionnel en Tunisie",
      image: "assets/all-products.png",
      metaTitle: "Emballage carton Tunisie | Conseils B2B",
      metaDescription: "Guide pour choisir un emballage carton adapte aux besoins industriels, logistiques et commerciaux en Tunisie.",
      excerpt: "Le bon emballage protege le produit, facilite la logistique et donne une image plus fiable a votre entreprise.",
      content: "Pour choisir un emballage carton professionnel, commencez par le poids du produit, la fragilite, le mode de transport et la duree de stockage. Une entreprise B2B a souvent besoin d'un emballage stable, facile a manipuler et coherent avec ses volumes. ArsanPack accompagne les professionnels avec des solutions de conditionnement, de protection et de cerclage adaptees aux flux industriels."
    },
    {
      id: "fabrication-cartons",
      title: "Fabrication de cartons: les criteres qui comptent pour les entreprises",
      image: "assets/brand-cover.jpg",
      metaTitle: "Fabrication cartons | ArsanPack Tunisie",
      metaDescription: "Les criteres a verifier pour une fabrication de cartons fiable: resistance, dimensions, usage et logistique.",
      excerpt: "Dimensions, resistance, usage final et delais: les cartons doivent suivre votre realite terrain.",
      content: "Une fabrication de cartons efficace depend de la resistance attendue, des dimensions, du type de produit et des conditions de transport. Pour les entreprises, l'objectif est de reduire les pertes, accelerer la preparation et proteger la marchandise jusqu'au client final."
    },
    {
      id: "packaging-industriel",
      title: "Packaging industriel: securiser palettes, lots et expeditions",
      image: "assets/workshop.png",
      metaTitle: "Packaging industriel Tunisie | Protection et cerclage",
      metaDescription: "Film etirable, feuillard, cornieres et rubans: les bases d'un packaging industriel fiable.",
      excerpt: "Le packaging industriel combine maintien, protection et identification pour eviter les ruptures de charge.",
      content: "Un packaging industriel performant associe film etirable, feuillard, cornieres de protection, rubans et accessoires adaptes. Cette combinaison stabilise les palettes, protege les angles et rend les operations d'expedition plus fiables."
    }
  ]
};
