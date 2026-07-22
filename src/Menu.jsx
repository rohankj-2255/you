import "./Menu.css";

const menuItems = [
  {
    id: 1,
    name: "Chicken Biriyani",
    price: "₹220",
    category: "Biriyani",
    image: "https://images.unsplash.com/photo-1701579231305-d84d8af9a3fd?w=600"
  },
  {
    id: 2,
    name: "Beef Burger",
    price: "₹180",
    category: "Burger",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
  },
  {
    id: 3,
    name: "Pepper Pizza",
    price: "₹350",
    category: "Pizza",
    image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=600"
  },
  {
    id: 4,
    name: "Grilled Chicken",
    price: "₹280",
    category: "Chicken",
    image: "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=600"
  },
  {
    id: 5,
    name: "Shawarma",
    price: "₹160",
    category: "Arabic",
    image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=600"
  },
  {
    id: 6,
    name: "French Fries",
    price: "₹120",
    category: "Snacks",
    image: "https://images.unsplash.com/photo-1576107232684-1279f390859f?w=600"
  }
];

function Menu() {
  return (
    <div className="menu-page">

      <div className="menu-header">
        <h1>Our Delicious Menu</h1>
        <p>Fresh • Healthy • Delicious</p>
      </div>

      <div className="category-buttons">
        <button>All</button>
        <button>Biriyani</button>
        <button>Burger</button>
        <button>Pizza</button>
        <button>Chicken</button>
      </div>

      <div className="menu-grid">
        {menuItems.map((item) => (
          <div className="menu-card" key={item.id}>
            <img src={item.image} alt={item.name} />

            <div className="menu-content">
              <h3>{item.name}</h3>

              <span>{item.category}</span>

              <div className="price-row">
                <h4>{item.price}</h4>

                <button>Add</button>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

export default Menu;