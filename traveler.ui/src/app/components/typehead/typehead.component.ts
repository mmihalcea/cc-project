import {Component, EventEmitter, Input, OnInit, Output} from '@angular/core';
import {
  IonButton,
  IonButtons, IonCheckbox,
  IonContent,
  IonHeader, IonItem, IonList,
  IonSearchbar,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {CommonModule} from "@angular/common";
import {IdNameResponse} from "../../shared/models/id-name-response";

@Component({
  selector: 'app-typehead',
  templateUrl: './typehead.component.html',
  styleUrls: ['./typehead.component.scss'],
  imports: [
    IonHeader,
    IonToolbar,
    IonButton,
    IonButtons,
    IonTitle,
    IonSearchbar,
    IonContent,
    IonList,
    IonItem,
    IonCheckbox,
    CommonModule
  ]
})
export class TypeheadComponent  implements OnInit {

  @Input() items: IdNameResponse[] = [];
  @Input() selectedItems: IdNameResponse[] = [];
  @Input() title = 'Selectare Proprietar';
  @Input() multiple = false;

  @Output() selectionCancel = new EventEmitter<void>();
  @Output() selectionChange = new EventEmitter<IdNameResponse[]>();

  filteredItems: IdNameResponse[] = [];
  workingSelectedValues: IdNameResponse[] = [];

  ngOnInit() {
    this.filteredItems = [...this.items];
    this.workingSelectedValues = [...this.selectedItems];
  }

  cancelChanges() {
    this.selectionCancel.emit();
  }

  confirmChanges() {
    this.selectionChange.emit(this.workingSelectedValues);
  }

  searchbarInput(event: Event) {
    const inputElement = event.target as HTMLInputElement;
    this.filterList(inputElement.value);
  }

  filterList(searchQuery: string | undefined) {
    if (searchQuery === undefined || searchQuery.trim() === '') {
      this.filteredItems = [...this.items];
    } else {
      const normalizedQuery = searchQuery.toLowerCase();
      this.filteredItems = this.items.filter((item) => item.name.toLowerCase().includes(normalizedQuery));
    }
  }

  isChecked(value: number): boolean {
    return this.workingSelectedValues.map(v=> v.id).includes(value);
  }

  checkboxChange(event: CustomEvent<{ checked: boolean; value: IdNameResponse }>) {
    const { checked, value } = event.detail;

    if (checked) {
      if(!this.multiple && this.workingSelectedValues.length > 0) {
        this.workingSelectedValues = [];
        this.workingSelectedValues.push(value);
      }else{
        this.workingSelectedValues = [...this.workingSelectedValues, value];
      }

    } else {
      this.workingSelectedValues = this.workingSelectedValues.filter((item) => item.id !== value.id);
    }
  }

}
