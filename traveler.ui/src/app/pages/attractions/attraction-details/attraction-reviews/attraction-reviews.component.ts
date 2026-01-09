import {Component, Input, OnInit} from '@angular/core';
import {DataView} from "primeng/dataview";
import {Rating} from "primeng/rating";
import {FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators} from "@angular/forms";
import {AttractionsService} from "../../attractions.service";
import {AttractionReviewResponse} from "./attraction-review-response.model";
import {CommonModule, DatePipe} from "@angular/common";
import {
  IonButton,
  IonButtons,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput, IonItem,
  IonModal,
  IonRow, IonTextarea,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";

@Component({
  selector: 'app-attraction-reviews',
  templateUrl: './attraction-reviews.component.html',
  styleUrls: ['./attraction-reviews.component.scss'],
  imports: [
    DataView,
    Rating,
    ReactiveFormsModule,
    FormsModule,
    DatePipe,
    CommonModule,
    IonButton,
    IonInput,
    IonGrid,
    IonRow,
    IonCol,
    IonModal,
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonContent,
    IonItem,
    IonTextarea,
  ]
})
export class AttractionReviewsComponent implements OnInit {
  @Input() reviews: Array<AttractionReviewResponse> | undefined = [];
  @Input() attractionId: number | undefined = -1;
  displayDialog = false;
  reviewForm: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private attractionsService: AttractionsService) {
  }

  ngOnInit() {
    this.initForm();
  }

  initForm(): void {
    this.reviewForm = this.fb.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      rating: [0, Validators.required]
    });
  }

  showDialog() {
    this.displayDialog = true;
  }

  hideDialog() {
    this.displayDialog = false;
  }

  onSubmit() {
    if (this.reviewForm.valid) {
      this.attractionsService.addReview(this.reviewForm.value, Number(this.attractionId)).subscribe(res => {
        this.reviews = res.reviews;
        this.displayDialog = false;
        this.reviewForm.reset();
      });
    }
  }
}
