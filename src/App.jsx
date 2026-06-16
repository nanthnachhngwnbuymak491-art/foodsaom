import React from 'react'
import FoodCard from './components/FoodCard' // 👈 เช็กดีๆ ว่าโฟลเดอร์ชื่อ components ใช่ไหม
import { foods } from './data/foods'         // 👈 เช็กดีๆ ว่าโฟลเดอร์ชื่อ data ใช่ไหม

// ลบ import './App.css' ออกก่อนชั่วคราวเผื่อไม่มีไฟล์ จะได้ตัดตัวแปรที่ทำให้รันไม่ผ่านออกไป

const App = () => {
  return (
    <div className="app-container min-vh-100 py-5 bg-light">
      <div className="container">
        <div className="text-center mb-5 mt-3">
          <h1 className="display-4 fw-bold text-dark mb-3">My Favorite Foods</h1>
          <p className="lead text-muted mx-auto" style={{ maxWidth: '600px' }}>
            รวมเมนูอาหารจานโปรดแสนอร่อย คัดสรรมาให้เลือกทานกันได้ตามใจชอบเลยครับ!
          </p>
        </div>
        
        {/* เช็กว่ามีข้อมูลในอาหารไหมก่อนจะ map เพื่อความปลอดภัย */}
        <div className="row g-4">
          {foods && foods.length > 0 ? (
            foods.map((food) => (
              <FoodCard key={food.id} food={food} />
            ))
          ) : (
            <div className="text-center text-muted">ไม่พบข้อมูลอาหาร</div>
          )}
        </div>
      </div>
    </div>
  )
}

export default App