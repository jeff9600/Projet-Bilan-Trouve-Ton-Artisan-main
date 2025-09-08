import { Component, OnInit } from '@angular/core';
import { ArtisansService, Artisan } from '../../artisans.service';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-artisan-liste',
  standalone: false,
  templateUrl: './artisan-liste.component.html',
  styleUrls: ['./artisan-liste.component.scss']
})
export class ArtisanListeComponent implements OnInit {

  // Liste complète des artisans
  artisans: Artisan[] = [];

  // Liste des artisans après filtrage (affichée à l’écran)
  filteredArtisans: Artisan[] = [];

  constructor(
    private _artisansService: ArtisansService, // Service pour récupérer les données
    private route: ActivatedRoute             // Pour lire les paramètres d'URL
  ) {}

  ngOnInit(): void {

    // Récupère les artisans au chargement du composant
    this._artisansService.getArtisan().subscribe(data => {

      // S'assure que chaque id est bien un nombre
      this.artisans = data.map(artisan => ({
        ...artisan,
        id: Number(artisan.id) // Convertir id en nombre
      }));
      this.applyFilter(); // Applique les filtres dès le début
    });

    this.route.queryParams.subscribe(params => {
      this.applyFilter(); // Réappliquer le filtre à chaque changement
    });
  }

  // Fonction de filtrage selon la catégorie et/ou le terme de recherche
  private applyFilter(): void {
    const category = this.route.snapshot.queryParams['category']?.toLowerCase();
    const search = this.route.snapshot.queryParams['search']?.toLowerCase();
    
    // Filtrage par catégorie si spécifiée
    this.filteredArtisans = category
      ? this.artisans.filter(artisan => artisan.category.toLowerCase() === category.toLowerCase())
      : [...this.artisans];

     this.filteredArtisans = [...this.artisans];

        if (category) {
          this.filteredArtisans = this.filteredArtisans.filter(
          artisan => artisan.category.toLowerCase() === category
          );
        }

        // Filtrage par recherche si spécifiée
      if (search) {
    // Filtrage intelligent : exact match du nom, sinon filtrage large
    const exactMatch = this.filteredArtisans.find(
      artisan => artisan.name.toLowerCase() === search
    );
    if (exactMatch) {
      this.filteredArtisans = [exactMatch];
    } else {
      this.filteredArtisans = this.filteredArtisans.filter(artisan => // Sinon, recherche plus large sur plusieurs champs
        artisan.name.toLowerCase().includes(search) ||
        artisan.category.toLowerCase().includes(search) ||
        artisan.location.toLowerCase().includes(search) ||
        artisan.specialty.toLowerCase().includes(search) 
      );
      }
    }
  }

  // Renvoie le chemin de l'image associée à une catégorie
  getImageUrl(category: string): string {
  switch (category.toLowerCase()) {
    case 'bâtiment':
      return '/batiment.jpeg';
    case 'fabrication':
      return '/Fabrcation.jpg';
    case 'services':
      return '/Services.jpg';
    case 'alimentation':
      return '/alimentation.jpg';
    default:
      return 'https://via.placeholder.com/286x180.png?text=Artisan'; // Image par défaut si la catégorie n’est pas reconnue
  }
}

}