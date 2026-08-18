import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { Student } from './models/student.model';
import { StudentService } from './services/student.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  students: Student[] = [];
  private sub?: Subscription;

  constructor(private studentService: StudentService) {}

  ngOnInit(): void {
    this.sub = this.studentService.getStudents().subscribe(students => {
      this.students = students;
    });
  }

  ngOnDestroy(): void {
    this.sub?.unsubscribe();
  }

  onStudentAdded(newStudent: Omit<Student, 'id' | 'status'>): void {
    this.studentService.addStudent(newStudent);
  }
}
