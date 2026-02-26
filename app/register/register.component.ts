import { Component, Inject } from '@angular/core';
import { CommonModule, DOCUMENT } from '@angular/common';
import { FormControl, FormGroup, ReactiveFormsModule, Validators, FormsModule, AbstractControl, ValidationErrors } from '@angular/forms';

// Angular Material Imports
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatRadioModule } from '@angular/material/radio';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSliderModule } from '@angular/material/slider';
import { MatCardModule } from '@angular/material/card';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatSelectModule } from '@angular/material/select';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    CommonModule, ReactiveFormsModule, FormsModule,
    MatButtonModule, MatFormFieldModule, MatInputModule,
    MatRadioModule, MatDatepickerModule, MatNativeDateModule,
    MatSliderModule, MatCardModule, MatToolbarModule,
    MatIconModule, MatCheckboxModule,
    MatSlideToggleModule, MatSelectModule, MatSnackBarModule
  ],
  templateUrl: './register.component.html',
  styleUrl: './register.component.css'
})
export class RegisterComponent {
  isDarkMode = false;
  roles: string[] = ['Frontend Developer', 'Backend Developer', 'UI/UX Designer', 'Product Manager'];

  constructor(private snackBar: MatSnackBar, @Inject(DOCUMENT) private document: Document) {}

  // Password Validator: Alphanumeric, starts with letter, min 8 characters
  passwordValidator(control: AbstractControl): ValidationErrors | null {
    const value = control.value || '';
    const valid = /^[a-zA-Z][a-zA-Z0-9]{7,}$/.test(value);
    return valid ? null : { passwordInvalid: true };
  }

  // Age Validator: Born in 2006 or earlier
  ageValidator(control: AbstractControl): ValidationErrors | null {
    if (!control.value) return null;
    const year = new Date(control.value).getFullYear();
    return year <= 2006 ? null : { tooYoung: true };
  }

  formdata = new FormGroup({
    userName: new FormControl('', Validators.required),
    email: new FormControl('', [Validators.required, Validators.email]),
    password: new FormControl('', [Validators.required, this.passwordValidator]),
    gender: new FormControl('', Validators.required),
    birthDate: new FormControl(null, [Validators.required, this.ageValidator]),
    angularSkillLevel: new FormControl(5),
    role: new FormControl('', Validators.required),
    subscribe: new FormControl(false)
  });

  toggleTheme() {
    this.isDarkMode = !this.isDarkMode;
    this.document.body.classList.toggle('dark-theme', this.isDarkMode);
  }

  onClickSubmit(data: any) {
    if (this.formdata.valid) {
      this.snackBar.open('Registration Successful! Welcome to the network.', 'Dismiss', {
        duration: 5000,
        horizontalPosition: 'right',
        verticalPosition: 'top'
      });
      console.log("Form Data:", data);
    }
  }
}
