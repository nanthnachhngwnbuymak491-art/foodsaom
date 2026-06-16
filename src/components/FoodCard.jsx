import React from 'react'


const FoodCard = ({ food }) => {
   
    const { name, type, price, image } = food;

    return (
        <div className="col-md-3 mb-4">
            <div className="card h-100 shadow-sm border-0" style={{ borderRadius: '12px', overflow: 'hidden' }}>
                <img
                    src={image}
                    className="card-img-top"
                    alt={name || "รูปภาพอาหาร"}
                    style={{ height: '160px', objectFit: 'cover' }}
                />
                <div className="card-body p-3">
                    <h5 className="card-title fw-bold text-dark">{name}</h5>
                    <p className="card-text text-muted mb-2" style={{ fontSize: '0.9rem' }}>
                        ประเภท: {type}
                    </p>
                    <p className="card-text text-primary fw-bold mb-0">
                        ราคา: {price} บาท
                    </p>
                </div>
            </div>
        </div>
    )
}

export default FoodCard