import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// Interface décrivant la structure d’un artisan
export interface Artisan {
  id: number | string; // L’ID peut être un nombre ou une chaîne
  name: string;
  specialty: string;
  note: number;
  location: string;
  about: string;
  email: string;
  website: string;
  category: string;
  top: boolean;
}

// Service injectable disponible dans toute l’application
@Injectable({
  providedIn: 'root'
})
export class ArtisansService {
  private _url: string = '/assets/data/datas.json'; // Chemin vers le fichier JSON contenant les artisans

  constructor(private http: HttpClient) { }

  getArtisan(): Observable<Artisan[]> {   // Méthode pour récupérer la liste des artisans depuis le fichier JSON
    return this.http.get<Artisan[]>(this._url);
  }
}