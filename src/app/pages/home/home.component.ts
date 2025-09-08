import { Component, OnInit } from '@angular/core';
import { ArtisansService, Artisan } from '../../artisans.service';

@Component({
  selector: 'app-home',
  standalone: false,
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit { // Tableau des 3 artisans les mieux notés
  topRatedArtisans: Artisan[] = []; 

  constructor(private artisanService: ArtisansService) {}

  ngOnInit(): void {

    // Récupération des artisans depuis le service au chargement du composant
    this.artisanService.getArtisan().subscribe(data => {
      this.topRatedArtisans = data
        .sort((a, b) => Number(b.note) - Number(a.note)) // tri décroissant
        .slice(0, 3); // prendre les 3 premiers
    });
  }

  // Méthode pour obtenir l'URL de l'image en fonction de la catégorie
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
      return 'https://via.placeholder.com/286x180.png?text=Artisan';
  }
}
}
