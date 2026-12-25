// ฟอร์มเพิ่มอุปกรณ์
//
// CP3
//   - เขียน interface AddFormProps ที่มี onAdd: (name: string) => boolean
//   - useState เก็บชื่อที่กำลังพิมพ์
//   - <input> ใส่ทั้ง value และ onChange
//   - <form onSubmit={...}> เรียก e.preventDefault() ก่อน แล้วเรียก onAdd(name)
//     ได้ true (เพิ่มสำเร็จ) จึงล้างช่อง
//   - ปุ่มส่งฟอร์มชื่อ "เพิ่ม"

import { useState } from "react";

interface AddFormProps {
  onAdd: (name: string) => boolean
}

export function AddForm({ onAdd } : AddFormProps) {
  const [name, setName] = useState("");

  return (
    <form onSubmit={(e) => { e.preventDefault(); if (onAdd(name)) setName(""); }}>
    <input value={name} onChange={(e) => setName(e.target.value)} />
    <button type="submit">เพิ่ม</button>
    </form>
  );
}
