import { Component, Input, OnChanges, SimpleChanges } from '@angular/core';
import { Student } from '../../models/student.model';
import { StudentService } from '../../services/student.service';

@Component({
  selector: 'app-student-list',
  templateUrl: './student-list.component.html',
  styleUrls: ['./student-list.component.css']
})
export class StudentListComponent implements OnChanges {
  @Input() students: Student[] = [];

  searchTerm = '';
  sortAscending = true;
  listVisible = true;

  filteredStudents: Student[] = [];

  constructor(private studentService: StudentService) {}

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['students']) {
      this.applyFilters();
    }
  }

  onSearchChange(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  toggleSort(): void {
    this.sortAscending = !this.sortAscending;
    this.applyFilters();
  }

  toggleListVisibility(): void {
    this.listVisible = !this.listVisible;
  }

  deleteStudent(id: number): void {
    this.studentService.deleteStudent(id);
  }

  private applyFilters(): void {
    let result = this.students.filter(s =>
      s.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );

    result = [...result].sort((a, b) =>
      this.sortAscending ? a.grade - b.grade : b.grade - a.grade
    );

    this.filteredStudents = result;
  }

  get passedCount(): number {
    return this.students.filter(s => s.status === 'Passed').length;
  }

  get failedCount(): number {
    return this.students.filter(s => s.status === 'Failed').length;
  }
}
