import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { HttpClient } from '@angular/common/http'; 
import { UserService } from '../services/user.service';
import { User } from '../models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, FormsModule], 
  templateUrl: './user-list.component.html' // ตรวจสอบชื่อไฟล์ให้ตรงกับ .html ในโฟลเดอร์ของคุณ (ถ้าในโฟลเดอร์ไม่มี .component ให้ลบออกได้ครับ)
})
export class UserListComponent implements OnInit {
  users: User[] = [];

  // ตัวแปรสำหรับผูกข้อมูลฟอร์มเพิ่มผู้ใช้ใหม่ (ปรับเป็น string ทั้งหมดแล้ว)
  newFullName: string = '';
  newEmail: string = '';
  newPassword: string = ''; 

  private apiUrl = 'http://localhost:5000/api/User';

  constructor(private userService: UserService, private http: HttpClient) { }

  ngOnInit(): void {
    this.loadUsers();
  }

  // ฟังก์ชันโหลดข้อมูลผู้ใช้งานจาก API
  loadUsers(): void {
    this.userService.getUsers().subscribe({
      next: (data: User[]) => {
        this.users = data;
      },
      error: (err: any) => {
        console.error('Error fetching users:', err);
      }
    });
  }

  // ฟังก์ชันสำหรับเพิ่มผู้ใช้ใหม่ (POST)
  addUser(): void {
    if (!this.newFullName || !this.newEmail || !this.newPassword) {
      alert('กรุณากรอกข้อมูลให้ครบถ้วนทุกช่อง');
      return;
    }

    const newUserPayload = {
      full_name: this.newFullName,
      email: this.newEmail,
      password: this.newPassword // ส่งค่า string ไปยัง C# Web API ตรงๆ ไม่ต้องแปลงเป็นตัวเลข
    };

    this.http.post(this.apiUrl, newUserPayload).subscribe({
      next: () => {
        this.loadUsers(); // ดึงข้อมูลใหม่มาแสดงในตารางทันที
        this.resetForm(); // ล้างกล่องข้อความในฟอร์มให้ว่าง
      },
      error: (err) => {
        console.error('Error adding user:', err);
      }
    });
  }

  // ฟังก์ชันสำหรับลบผู้ใช้ (DELETE)
  deleteUser(id: number): void {
    if (confirm('คุณแน่ใจหรือไม่ว่าต้องการลบผู้ใช้งานนี้?')) {
      this.http.delete(`${this.apiUrl}/${id}`).subscribe({
        next: () => {
          this.loadUsers(); // อัปเดตตารางให้แสดงผลล่าสุดหลังลบสำเร็จ
        },
        error: (err) => {
          console.error('Error deleting user:', err);
        }
      });
    }
  }

  // ฟังก์ชันเคลียร์ฟอร์มกรอกข้อมูล
  resetForm(): void {
    this.newFullName = '';
    this.newEmail = '';
    this.newPassword = '';
  }
}