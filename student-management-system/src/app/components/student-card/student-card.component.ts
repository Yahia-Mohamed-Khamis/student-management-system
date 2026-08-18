import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Student, getPerformanceLabel } from '../../models/student.model';

@Component({
  selector: 'app-student-card',
  templateUrl: './student-card.component.html',
  styleUrls: ['./student-card.component.css']
})
export class StudentCardComponent {
  @Input() student!: Student;
  @Output() delete = new EventEmitter<number>();

  showDetails = false;

  toggleDetails(): void {
    this.showDetails = !this.showDetails;
  }

  onDelete(): void {
    this.delete.emit(this.student.id);
  }

  get performanceLabel(): string {
    return getPerformanceLabel(this.student.grade);
  }

  get isPassed(): boolean {
    return this.student.status === 'Passed';
  }
}
