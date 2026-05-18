// import { ProfileCard } from "./assets/Profilecard.jsx";
import { ProductCard } from "./assets/Profilecard";
import { Counter } from "./assets/CounterApp";
import { InputPreview } from "./assets/CounterApp";
import { TodoList } from "./assets/CounterApp";
import { Toggle } from "./assets/CounterApp";
function App() {
  const data = [
    { name: "Divya", age: 22, role: "Software Developer", salary: 50000 },
    { name: "Bhanu", age: 20, role: "Tester", salary: 45000 },
    { name: "Thanvika", age: 4, role: "Doctor", salary: 60000 },
    { name: "Chaswika", age: 6, role: "IAS", salary: 70000 },
  ];

  const items = [
    {
      name: "Mango",
      price: 100,
      qnt: 5,
      img: "https://t3.ftcdn.net/jpg/14/33/67/50/360_F_1433675088_KywMtAfZgtsIHPkkrnvw7vUiKoD1mLSp.jpg",
    },
    {
      name: "Apple",
      price: 150,
      qnt: 2,
      img: "https://marketplace.canva.com/Pk_Vc/MAFsWnPk_Vc/1/tl/canva-red-apple-fruit-MAFsWnPk_Vc.png",
    },
    {
      name: "Orange",
      price: 65,
      qnt: 3,
      img: "https://www.shutterstock.com/shutterstock/photos/2053015835/display_1500/stock-photo-orange-with-sliced-and-green-leaves-isolated-on-white-background-2053015835.jpg",
    },
    {
      name: "Papaya",
      price: 30,
      qnt: 1,
      img: "https://bio-basket.com/cdn/shop/files/Papaya_-min.png?v=1756702152",
    },
    {
      name: "promoganet",
      price: 90,
      qnt: 2,
      img: "https://m.media-amazon.com/images/I/61GsBpMM-IL._AC_UF1000,1000_QL80_.jpg",
    },
    {
      name: "jackfruit",
      price: 200,
      qnt: 1,
      img: "https://www.shutterstock.com/image-photo/ripe-jackfruit-plantation-background-260nw-2453997129.jpg",
    },
  ];

  // return <ProfileCard data={data} />;
  // return <ProductCard data={items} />;
  // return(<Counter/>)
  // return <InputPreview />;
  return <TodoList />;
  // return <Toggle />;
}

export { App };
