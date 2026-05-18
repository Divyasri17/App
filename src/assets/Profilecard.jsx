import "../App.css";
// ../App.css becasuse . means same folder .. meas go to back folder

function ProfileCard({ data }) {
  return (
    <>
      {data.map((d, index) => {
        return (
          <div className="box" key={index}>
            <h1 className="heading">{d.name}</h1>
            <p className="data">{d.age}</p>
            <p className="data">{d.role}</p>
            <p className="data">{d.salary}</p>
          </div>
        );
      })}
    </>
  );
}
// { name: "Divya", age: 22, role: "Software Developer", salary: 50000 },

export { ProfileCard };

function ProductCard({ data }) {
  return (
    <>
      {data.map((i, index) => (
        <div className="card" key={index}>
          <img className="image" src={i.img} alt={i.name} />
          <h1 className="name">{i.name}</h1>
          <p className="data">{i.price}</p>
          <p className="data">{i.qnt}</p>
        </div>
      ))}
    </>
  );
}
/* name: "jackfruit", price: 200, qnt: 1, img: "https://www.shutterstock.com/image-photo/ripe-jackfruit-plantation-background-260nw-2453997129.jpg" }, */

export { ProductCard };
