import {Component, Input} from '@angular/core';

@Component({
  selector: 'app-rating',
  imports: [],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.scss'
})
export class RatingComponent {

  @Input() raiting: number = 0;
  maxRating: number = 5;

  get fullStars(): number {
    return Math.floor(this.raiting);
  }

  get hasHalfStar(): boolean {
    return this.raiting % 1 !== 0;
  }

  get emptyStars(): number {
    return this.maxRating - Math.ceil(this.raiting);
  }
}
