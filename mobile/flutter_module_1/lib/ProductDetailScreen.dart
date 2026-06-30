import 'package:flutter/material.dart';

class ProductDetailScreen extends StatelessWidget {
  // สร้างตัวแปรประเภท Map มารอรับ Object ข้อมูลที่ถูกส่งข้ามมาจากหน้าแรก
  final Map product; 

  const ProductDetailScreen({super.key, required this.product});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(
        title: Text(product['name'] ?? 'รายละเอียดสินค้า'), // ดึงชื่อสินค้ามาเป็นหัวข้อด้านบน
        backgroundColor: Colors.blueAccent,
      ),
      body: Padding(
        padding: const EdgeInsets.all(16.0),
        child: Column(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            Card(
              elevation: 4,
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
              child: Padding(
                padding: const EdgeInsets.all(20.0),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      "ชื่อสินค้า: ${product['name'] ?? 'ไม่มีชื่อสินค้า'}",
                      style: const TextStyle(fontSize: 22, fontWeight: FontWeight.bold),
                    ),
                    const SizedBox(height: 10),
                    Text(
                      "รายละเอียด: ${product['description'] ?? 'ไม่มีรายละเอียดสินค้า'}",
                      style: const TextStyle(fontSize: 16, color: Colors.black87),
                    ),
                    const SizedBox(height: 15),
                    const Divider(), // เส้นคั่นกลางสวยๆ
                    const SizedBox(height: 15),
                    Text(
                      "ราคา: ฿${product['price'] ?? '0.00'}",
                      style: const TextStyle(fontSize: 20, color: Colors.green, fontWeight: FontWeight.bold),
                    ),
                    const SizedBox(height: 5),
                    Text(
                      "คงเหลือ: ${product['stock'] ?? '0'} ชิ้น",
                      style: const TextStyle(fontSize: 16, color: Colors.blueGrey),
                    ),
                  ],
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }
}