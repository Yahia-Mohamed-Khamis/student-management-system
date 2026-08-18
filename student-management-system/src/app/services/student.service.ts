import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { Student, getStatus } from '../models/student.model';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  private nextId = 4;

  private students: Student[] = [
    { id: 1, name: 'Aya Mostafa', age: 20, grade: 88, status: getStatus(88) },
    { id: 2, name: 'Omar Hassan', age: 19, grade: 42, status: getStatus(42) },
    { id: 3, name: 'Laila Kamal', age: 22, grade: 97, status: getStatus(97) }
  ];

  private studentsSubject = new BehaviorSubject<Student[]>(this.students);

  /** Returns an observable stream of the current student list. */
  getStudents(): Observable<Student[]> {
    return this.studentsSubject.asObservable();
  }

  /** Adds a new student (id + status are computed here). */
  addStudent(newStudent: Omit<Student, 'id' | 'status'>): void {
    const student: Student = {
      ...newStudent,
      id: this.nextId++,
      status: getStatus(newStudent.grade)
    };
    this.students = [...this.students, student];
    this.studentsSubject.next(this.students);
  }

  /** Deletes a student by id. */
  deleteStudent(id: number): void {
    this.students = this.students.filter(s => s.id !== id);
    this.studentsSubject.next(this.students);
  }
}
