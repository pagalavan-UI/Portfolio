import { Component, Input } from '@angular/core';

export interface SkillCard {
  title: string;
  detail: string;
  label?: string;
}

@Component({
  selector: 'app-skill-card',
  templateUrl: './skill-card.component.html',
  styleUrls: ['./skill-card.component.css']
})
export class SkillCardComponent {
  @Input() skill!: SkillCard;
}
