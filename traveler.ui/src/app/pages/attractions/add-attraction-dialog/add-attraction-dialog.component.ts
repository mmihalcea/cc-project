import {Component, Input, OnInit, ViewChild} from '@angular/core';
import {ModalController} from "@ionic/angular";

import {AttractionsService} from "../attractions.service";
import {AddAttractionDataResponse} from "../add-attraction-data-response";
import {FormControl, FormGroup, ReactiveFormsModule, Validators} from "@angular/forms";
import {AddAttractionRequest} from "./add-attraction-request";
import {PolicySelectionModel} from "./policy-selection-model";
import {AttractionPolicyResponse} from "../attraction-policy-response";
import {ToastService} from "../../../shared/services/toast.service";
import {FileUploadComponent} from "../../../components/file-upload/file-upload.component";
import {CommonModule} from "@angular/common";
import {AddressSearchComponent} from "./address-search/address-search.component";
import {TypeheadComponent} from "../../../components/typehead/typehead.component";
import {
  IonButton,
  IonButtons,
  IonCol,
  IonContent,
  IonGrid,
  IonHeader,
  IonInput,
  IonItem,
  IonItemDivider,
  IonLabel,
  IonList,
  IonModal,
  IonRow,
  IonSelect,
  IonSelectOption,
  IonSpinner,
  IonTextarea,
  IonTitle,
  IonToolbar
} from "@ionic/angular/standalone";
import {IdNameResponse} from "../../../shared/models/id-name-response";
import {AttractionDetailsResponse} from "../attraction-details/attraction-details-response";
import _default from "chart.js/dist/plugins/plugin.tooltip";
import {PhotoDetailsModel} from "./photo-details-model";

@Component({
  selector: 'app-add-attraction-dialog',
  templateUrl: './add-attraction-dialog.component.html',
  imports: [CommonModule, FileUploadComponent, ReactiveFormsModule, AddressSearchComponent, TypeheadComponent, IonHeader,
    IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonSpinner, IonItem, IonInput, IonTextarea, IonSelect,
    IonSelectOption, IonItemDivider, IonLabel, IonList, IonGrid, IonRow, IonCol, IonModal],
  styleUrls: ['./add-attraction-dialog.component.scss'],
})
export class AddAttractionDialogComponent implements OnInit {
  @ViewChild('ownersModal', {static: true}) modal!: IonModal;
  @Input() type: string | undefined;
  @Input() attractionId: number | undefined;
  selectedOwnerText = 'Niciun propretar selectat';
  selectedOwner: IdNameResponse[] = [];
  maxNrOfFiles = new Array(6);
  uploadedFiles = new Array<PhotoDetailsModel>(this.maxNrOfFiles.length);
  attraction: AddAttractionRequest | undefined;
  attractionDetailsResponse: AttractionDetailsResponse | undefined;
  attractionDataResponse: AddAttractionDataResponse = {
    owners: [],
    counties: [],
    facilities: [],
    policyTypes: [],
    types: [],
    priceUnits: []
  };
  policies: PolicySelectionModel[] = [];
  addAttractionForm = new FormGroup({
    title: new FormControl('', Validators.required),
    description: new FormControl<string>('', Validators.required),
    type: new FormControl(-1, [Validators.required, Validators.min(0)]),
    facilities: new FormControl<number[]>([]),
    price: new FormControl(0.0),
    priceUnit: new FormControl(0),
    address: new FormGroup({
      county: new FormControl(-1, [Validators.required, Validators.min(0)]),
      city: new FormControl('', Validators.required),
      street: new FormControl('', Validators.required),
      streetNumber: new FormControl('', Validators.required),
      postCode: new FormControl('', Validators.required),
      lat: new FormControl('', Validators.required),
      lon: new FormControl('', Validators.required),
    })
  });

  addPolicyForm = new FormGroup({
    policyId: new FormControl<AttractionPolicyResponse>({id: -1, typeId: -1, name: ''}, Validators.required),
    policyDescription: new FormControl('', Validators.required),
  });

  constructor(private modalCtrl: ModalController, private attractionService: AttractionsService, private toastService: ToastService) {
  }

  ngOnInit() {
    if (this.type == 'add') {
      this.attractionService.getAddAttractionData().subscribe(data => this.attractionDataResponse = data);
    } else if (this.type == 'update') {
      this.attractionService.getUpdateAttractionData(Number(this.attractionId)).subscribe(data => {
        this.attractionDataResponse = data.formData;
        this.attractionDetailsResponse = data.attractionData;

        this.addAttractionForm.controls.title.setValue(data.attractionData.title);
        this.addAttractionForm.controls.description.setValue(data.attractionData.description);
        this.addAttractionForm.controls.type.setValue(data.attractionData.type.id);
        this.addAttractionForm.controls.facilities.setValue(data.attractionData.facilities.map(facility => facility.id));
        this.addAttractionForm.controls.price.setValue(data.attractionData.price);
        if (data.attractionData.priceUnit) {
          this.addAttractionForm.controls.priceUnit.setValue(data.attractionData.priceUnit.id);
        }
        // @ts-ignore
        this.addAttractionForm.controls.address.controls.county.setValue(data.formData.counties.find(county => county.name === data.attractionData.address.county).id);
        this.addAttractionForm.controls.address.controls.city.setValue(data.attractionData.address.city);
        this.addAttractionForm.controls.address.controls.street.setValue(data.attractionData.address.street);
        this.addAttractionForm.controls.address.controls.streetNumber.setValue(data.attractionData.address.streetNumber);
        this.addAttractionForm.controls.address.controls.postCode.setValue(data.attractionData.address.postCode);
        this.addAttractionForm.controls.address.controls.lon.setValue(String(data.attractionData.address.lon));
        this.addAttractionForm.controls.address.controls.lat.setValue(String(data.attractionData.address.lat));
        this.uploadedFiles = data.attractionData.images;

        if (data.attractionData.owner) {
          this.ownerSelectionChanged([data.attractionData.owner])
        }

        data.attractionData.policies?.forEach(policy => {
          let selectedPolicy = {
            id: policy.id,
            typeId: policy.typeId,
            name: policy.type,
            description: policy.description
          };
          this.policies?.push(selectedPolicy);
        })
      });
    }

    this.attraction = undefined;
  }

  submitForm() {
    const requestBody = this.addAttractionForm.value
    if (requestBody.title && requestBody.description && requestBody.address?.county && requestBody.type) {
      const formValue = {
        id: this.attractionDetailsResponse?.id,
        title: requestBody.title,
        description: requestBody.description,
        type: Number(requestBody.type),
        price: requestBody.price,
        priceUnit: requestBody.priceUnit,
        facilities: requestBody.facilities?.map(Number),
        policies: this.policies.map(p => ({id: p.id, typeId: p.typeId, description: p.description})),
        files: this.uploadedFiles,
        ownerId: this.selectedOwner.length > 0 ? this.selectedOwner[0].id : null,
        address: {
          county: Number(requestBody.address.county),
          lat: String(requestBody.address?.lat),
          lon: String(requestBody.address?.lon),
          city: String(requestBody.address?.city),
          street: String(requestBody.address?.street),
          streetNumber: String(requestBody.address?.streetNumber),
          postCode: String(requestBody.address?.postCode)
        }
      }

      if (this.type == 'add') {
        this.attractionService.addAttraction(formValue).subscribe({
          next: value => {
            this.toastService.presentToast(value.message, value.hasError ? 'warning' : 'success');
            return this.modalCtrl.dismiss(null, 'confirm');
          },
          error: error => this.toastService.presentToast("Problema la adaugarea atractiei", 'warning')
        });
      } else if (this.type == 'update') {
        this.attractionService.updateAttraction(formValue).subscribe({
          next: value => {
            this.toastService.presentToast(value.message, value.hasError ? 'warning' : 'success');
            return this.modalCtrl.dismiss(null, 'confirm');
          },
          error: error => this.toastService.presentToast("Problema la actualizarea atractiei", 'warning')
        });
      }
    }
  }

  cancel() {
    this.uploadedFiles = [];
    return this.modalCtrl.dismiss(null, 'cancel');
  }

  confirm() {
    return this.modalCtrl.dismiss(this.attraction, 'confirm');
  }

  onFileUpload($event: string, i: number) {
    if ($event === undefined) {
      this.uploadedFiles[i].base64Data = null;
    } else {
      if(this.uploadedFiles[i]){
        this.uploadedFiles[i] = {id: this.uploadedFiles[i].id, base64Data: $event};
        //this.uploadedFiles.splice(i, 0, {id: this.uploadedFiles[i].id, base64Data: $event});
      }else{
        this.uploadedFiles.splice(i, 0, {id: null, base64Data: $event});
      }


    }

    console.log(this.uploadedFiles);
  }

  addPolicy() {
    if (this.addPolicyForm.valid && this.addPolicyForm.controls.policyId.value && this.addPolicyForm.controls.policyDescription.value) {
      let selectedPolicy = {
        id: -1,
        typeId: this.addPolicyForm.controls.policyId.value.id,
        name: this.addPolicyForm.controls.policyId.value.name,
        description: this.addPolicyForm.controls.policyDescription.value
      };
      this.policies?.push(selectedPolicy);
      this.addPolicyForm.reset();
    }

  }

  removePolicyFromList(index: number) {
    this.policies.splice(index, 1);
  }

  ownerSelectionChanged(owner: IdNameResponse[]) {
    this.selectedOwner = owner;
    this.selectedOwnerText = this.formatData(owner);
  }

  private formatData(data: IdNameResponse[]): string {
    if (data.length === 1) {
      const fruit = this.attractionDataResponse?.owners.find((fruit) => fruit.id === data[0].id);
      return fruit ? fruit.name : '';
    }
    return `${data.length} items`;
  }
}
