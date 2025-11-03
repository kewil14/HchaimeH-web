import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent  {
  services = [
      { icon: '🏥', name: 'Urgences 24/7', description: 'Service d\'urgence disponible 24h/24' },
      { icon: '🔬', name: 'Laboratoire', description: 'Analyses médicales complètes' },
      { icon: '💊', name: 'Pharmacie', description: 'Large choix de médicaments' },
      { icon: '🩺', name: 'Consultations', description: 'Consultations générales et spécialisées' },
      { icon: '🏨', name: 'Hospitalisation', description: 'Chambres confortables et équipées' },
      { icon: '📱', name: 'Téléconsultation', description: 'Consultations à distance' }
  ];
}
