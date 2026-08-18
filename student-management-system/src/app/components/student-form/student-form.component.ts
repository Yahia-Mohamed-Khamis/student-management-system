import { Component, EventEmitter, Output } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Student } from '../../models/student.model';

@Component({
  selector: 'app-student-form',
  templateUrl: './student-form.component.html',
  styleUrls: ['./student-form.component.css']
})
export class StudentFormComponent {
  // Emits the newly created student (id/status assigned by parent/service)
  @Output() studentAdded = new EventEmitter<Omit<Student, 'id' | 'status'>>();

  studentForm: FormGroup;

  constructor(private fb: FormBuilder) {
    this.studentForm = this.fb.group({
      name: ['', [Validators.required]],
      age: [null, [Validators.required, Validators.min(18)]],
      grade: [null, [Validators.required, Validators.min(0), Validators.max(100)]]
    });
  }

  get name() {
    return this.studentForm.get('name');
  }

  get age() {
    return this.studentForm.get('age');
  }

  get grade() {
    return this.studentForm.get('grade');
  }

  onSubmit(): void {
    if (this.studentForm.invalid) {
      this.studentForm.markAllAsTouched();
      return;
    }

    const { name, age, grade } = this.studentForm.value;
    this.studentAdded.emit({ name, age, grade });
    this.studentForm.reset();
  }
}
