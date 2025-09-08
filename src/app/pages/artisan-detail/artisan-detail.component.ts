import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Artisan, ArtisansService } from '../../artisans.service';
import { HttpClient } from '@angular/common/http';
import { Subject } from 'rxjs';

declare var bootstrap: any;
@Component({
  selector: 'app-artisan-detail',
  standalone: false,
  templateUrl: './artisan-detail.component.html',
  styleUrls: ['./artisan-detail.component.scss']
})
export class ArtisanDetailComponent implements OnInit {

  // Artisan affiché
  artisan?: Artisan;

  // Données du formulaire de contact

  contact = {
    email: 'test@mail.com',
    name: '',
    subject: '',
    message: '',
    
  };

  constructor(
    private route: ActivatedRoute,            // Récupère les paramètres de l'URL
    private artisanService: ArtisansService, // Service pour obtenir les artisans
    private http: HttpClient                 // Pour envoyer le message via HTTP
  ) {}

ngOnInit():void{

  // Récupère l'ID depuis l'URL

  const id=Number(this.route.snapshot.paramMap.get('id'));
  this.artisanService.getArtisan().subscribe((artisans) => {
    this.artisan = artisans.find((a) => Number (a.id) === id);
  });
}

// Envoie le message de contact
sendMessage(): void {
  const payload = {
    name: this.contact.name,
    email: this.contact.email,
    subject: this.contact.subject,
    message: this.contact.message,
    artisanName: this.artisan?.name
  };

  this.http.post('http://localhost:3000/api/send-email', payload)
    .subscribe({
      next: () => {
        console.log('Message envoyé !');

        // Réinitialise le formulaire
        this.contact = { name: '', email: '', subject: '', message: '' };

        // Ferme la modal
        const modalEl = document.getElementById('contactModal');
        if (modalEl) {
          const modalInstance = bootstrap.Modal.getInstance(modalEl);
          if (modalInstance) {
            modalInstance.hide();
          }
        }
      },
      error: (err: any) => {
        console.error('Erreur envoi', err);
      }
    });
}

// Génère un tableau pour les étoiles pleines (note entière)
get fullStars(): number[] {
  if (!this.artisan) return [];
  return Array(Math.floor(this.artisan.note)).fill(0);
}

// Détermine s'il faut afficher une demi-étoile
get halfStar(): boolean {
  if (!this.artisan) return false;
  return this.artisan.note % 1 >= 0.5;
}

// Génère un tableau pour les étoiles vides (jusqu’à 5)
get emptyStars(): number[] {
  if (!this.artisan) return [];
  return Array(5 - Math.ceil(this.artisan.note)).fill(0);
}
}
