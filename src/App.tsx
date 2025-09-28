import { useState } from "react";

type Dish = {
  id: number;
  name: string;
  image: string;
  recipe: string;
};

const dishes: Dish[] = [
  { id: 1, name: "mancare1", image: "mancare1_imagine.jpg", 
    recipe: `Ingrediente/ mod de preparare nanananannananan` },
  { id: 2, name: "mancare2", image: "mancare2_imagine.jpg", 
    recipe: `Ingrediente/ mod de preparare nanannanana
    nananannannannana
    nanannnnnannananananan`
  },
  { id: 3, name: "mancare3", image: "mancare3_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 4, name: "mancare4", image: "mancare4_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 5, name: "mancare5", image: "mancare5_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 6, name: "mancare6", image: "mancare6_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 7, name: "mancare7", image: "mancare7_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 8, name: "mancare8", image: "mancare8_imagine.jpg", recipe: `Ingrediente/ mod de preparare` },
  { id: 9, name: "mancare9", image: "mancare9_imagine.jpg", recipe: `Ingrediente/ mod de preparare` }
];

function App() {
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null);
  const [search, setSearch] = useState("");
  const [isFocused, setIsFocused] = useState(false); 

  const filteredDishes = dishes.filter((dish) =>
    dish.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        width: "100vw",
        fontFamily: "verdana",
        color: "#331200",
        padding: "20px 60px",
        boxSizing: "border-box",
        overflowY: "auto",
        position: "relative",
        background: "#BA6150",
      }}
    >
      {!selectedDish && (
        <div style={{ display: "flex", flexDirection: "column" }}>
          {}
          <div style={{ textAlign: "center", marginBottom: "20px" }}>
            <h1 style={{ margin: 0, color: "#331200", fontWeight: "bold" }}>
              TITLUL (Mâncăruri tradiționale sau meniu molodovenes sau alte variante de titlu)
            </h1>
            <input
              type="text"
              placeholder="Caută"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{
                marginTop: "10px",
                padding: "10px",
                width: "300px",
                borderRadius: "8px",
                height: "15px",
                border: isFocused ? "2px solid #CC7F70" : "1px solid #913721",
                backgroundColor: isFocused ? "#913721": "#CC7F70",
                outline: "none",
              }}
            />
          </div>

          {}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(3, 1fr)",
              gap: "20px",
              boxSizing: "border-box",
            }}
          >
            {filteredDishes.map((dish) => (
              <div
                key={dish.id}
                onClick={() => setSelectedDish(dish)}
                style={{
                  border: "1px solid #913721",
                  borderRadius: "12px",
                  cursor: "pointer",
                  boxShadow: "0 2px 8px #913721",
                  background: "#CC7F70",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <img
                  src={dish.image}
                  alt={dish.name}
                  style={{
                    width: "100%",
                    height: "200px",
                    objectFit: "cover",
                  }}
                />
                <h3
                  style={{
                    margin: "10px 0",
                    fontWeight: "bold",
                    textAlign: "center",
                  }}
                >
                  {dish.name}
                </h3>
              </div>
            ))}
          </div>

          {}
<div style={{ textAlign: "center", marginTop: "30px" }}>
  <h2 style={{ color: "#331200", fontWeight: "bold" }}>feedback</h2>
  <textarea
              placeholder=":)"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              style={{
                marginTop: "10px",
                padding: "10px",
                width: "300px",
                borderRadius: "8px",
                height: "15px",
                border: isFocused ? "2px solid #CC7F70" : "1px solid #913721",
                backgroundColor: isFocused ? "#913721": "#CC7F70",
                outline: "none",
                resize: "none",
                color: "#331200",
    }}
  />
  <br />
  <button
  onClick={() => alert("Mulțumim pentru feedback!")}
    style={{
      marginTop: "15px",
      padding: "10px 20px",
      border: "none",
      borderRadius: "6px",
      background: "#913721",
      color: "white",
      fontFamily: "verdana",
    }}
  >
    Trimite
  </button>
</div>

        </div>
      )}

      {}
      {selectedDish && (
        <div
          style={{
            minHeight: "100vh",
            width: "100%",
            padding: "20px 60px",
            boxSizing: "border-box",
          }}
        >
          <h2 style={{ textAlign: "center", color: "#331200", fontWeight: "bold" }}>
            {selectedDish.name}
          </h2>
          <img
            src={selectedDish.image}
            alt={selectedDish.name}
            style={{
              width: "100%",
              height: "400px",
              objectFit: "cover",
              borderRadius: "12px",
              marginBottom: "20px",
            }}
          />
          <pre
            style={{
              whiteSpace: "pre-wrap",
              background: "#CC7F70",
              padding: "15px",
              fontFamily: "verdana",
              borderRadius: "8px",
              lineHeight: 1.6,
              maxHeight: "40vh",
              overflowY: "auto",
            }}
          >
            {selectedDish.recipe}
          </pre>
          <button
            onClick={() => setSelectedDish(null)}
            style={{
              outline: "none",
              marginTop: "15px",
              padding: "10px 20px",
              border: "none",
              borderRadius: "6px",
              background: "#913721",
              color: "white",
              cursor: "pointer",
              display: "block",
              marginLeft: "auto",
              marginRight: "auto",

            }}
          >
            Înapoi
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
